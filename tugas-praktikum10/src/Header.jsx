import fotoProfil from './assets/pixnio-avatar.png'
import './Header.css'

function Header() {
  const nama = 'Muhammad Ahsan'
  const nim = '2500016003'
  const programStudi = 'Sistem Informasi'
  const kampus = 'Universitas Ahmad Dahlan'
  const tagline = 'Mahasiswa Sistem Informasi | Front-End Developer & UI Designer'
  const terbukaUntukKolaborasi = true

  return (
    <header className="header">
      <div className="profile-picture">
        <a
          className="profile-image-link"
          href="https://pixnio.com/id/media/grafis-vektor-biru-avatar-ilustrasi"
          target="_blank"
          rel="noreferrer"
          aria-label="Buka sumber gambar profil di Pixnio"
        >
          <div className="profile-image-frame">
            <img src={fotoProfil} alt="Ilustrasi avatar laki-laki" className="foto-profil" />
          </div>
        </a>
      </div>
      <div className="header-content">
        <p className="eyebrow">Halo, saya</p>
        <h1>{nama}</h1>
        <p className="tagline">{tagline}</p>
        <div className="info-list">
          <span>NIM: {nim}</span>
          <span>{programStudi}</span>
          <span>{kampus}</span>
        </div>
        <p className="availability">
          {terbukaUntukKolaborasi
            ? '● Terbuka untuk kolaborasi'
            : 'Sedang fokus belajar'}
        </p>
        <nav className="header-links" aria-label="Navigasi profil">
          <a href="#tentang">Tentang Saya</a>
          <a href="#proyek">Lihat Proyek</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
