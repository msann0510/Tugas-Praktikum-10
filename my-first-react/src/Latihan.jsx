import "./Latihan.css";

function Latihan() {
  // --- Expression ---
  const mataKuliah = "Teknologi Web";
  const sks = 3;
  const nilaiUTS = 85;
  const nilaiUAS = 90;

  // --- Conditional Rendering ---
  const rataRata = (nilaiUTS + nilaiUAS) / 2;
  const lulus = rataRata >= 60;

  // --- List Rendering ---
  const mahasiswa = [
    { id: 1, nama: "Andi", nilai: 88 },
    { id: 2, nama: "Budi", nilai: 75 },
    { id: 3, nama: "Citra", nilai: 92 },
    { id: 4, nama: "Diana", nilai: 58 },
  ];

  return (
    <main className="latihan-page">
      <div className="latihan-container">
        <header className="latihan-header">
          <span className="latihan-eyebrow">React JSX</span>
          <h1>Latihan JSX</h1>
          <p className="latihan-subtitle">
            Expression, Conditional Rendering, dan List Rendering
          </p>
        </header>

        {/* 1. Expressions */}
        <section className="latihan-card">
          <div className="section-header">
            <h2>1. Expression dalam JSX</h2>
          </div>

          <div className="course-bar">
            <div>
              <span className="course-label">Mata Kuliah</span>
              <p className="course-name">{mataKuliah}</p>
            </div>
            <span className="sks-pill">{sks} SKS</span>
          </div>

          <div className="score-grid">
            <div className="score-item">
              <span className="score-label">Nilai UTS</span>
              <span className="score-value">{nilaiUTS}</span>
            </div>
            <div className="score-item">
              <span className="score-label">Nilai UAS</span>
              <span className="score-value">{nilaiUAS}</span>
            </div>
            <div className="score-item score-item--highlight">
              <span className="score-label">Rata-rata</span>
              <span className="score-value">{rataRata.toFixed(1)}</span>
            </div>
          </div>
        </section>

        {/* 2. Conditional Rendering */}
        <section className="latihan-card">
          <div className="section-header">
            <h2>2. Conditional Rendering</h2>
          </div>

          <div className="conditional-stack">
            {lulus ? (
              <p className="status-banner status-banner--lulus">
                <span className="status-dot" aria-hidden="true" />
                <span>
                  Status: <strong>LULUS</strong>
                </span>
              </p>
            ) : (
              <p className="status-banner status-banner--tidak-lulus">
                <span className="status-dot" aria-hidden="true" />
                <span>
                  Status: <strong>TIDAK LULUS</strong>
                </span>
              </p>
            )}

            {rataRata >= 85 && (
              <div className="grade-callout">
                <span className="grade-badge" aria-hidden="true">
                  A
                </span>
                <p>
                  <strong>Selamat! Anda mendapat nilai A.</strong>
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 3. List Rendering */}
        <section className="latihan-card">
          <div className="section-header">
            <h2>3. List Rendering</h2>
            <span className="section-meta">{mahasiswa.length} Mahasiswa</span>
          </div>

          <div className="table-wrapper">
            <table className="latihan-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama</th>
                  <th>Nilai</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mahasiswa.map((mhs) => {
                  const isLulus = mhs.nilai >= 60;
                  return (
                    <tr key={mhs.id}>
                      <td className="col-no">{mhs.id}</td>
                      <td className="col-nama">{mhs.nama}</td>
                      <td className="col-nilai">{mhs.nilai}</td>
                      <td>
                        <span
                          className={`badge ${
                            isLulus ? "badge--lulus" : "badge--tidak-lulus"
                          }`}
                        >
                          {isLulus ? "Lulus" : "Tidak Lulus"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Latihan;
