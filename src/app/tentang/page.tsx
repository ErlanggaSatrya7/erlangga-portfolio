const bagian = [
  ["Pengalaman", [
    ["Artavista Karya Teknologi", "8 bulan pengalaman kerja."],
    ["Asisten Laboratorium", "5 periode, mendampingi praktikum algoritma, OOP, dan pemrograman web."],
    ["Asah dan Pijak", "Program pelatihan AI dan full-stack."],
  ]],
  ["Berbagi", [
    ["Pemateri AI, SMKN 1 Kamal (2026)", "Mengajar siswa RPL dan TKJ, termasuk membuat portofolio."],
    ["Juri UI/UX, Technotainment 2026", "Menjadi juri kompetisi desain UI/UX."],
  ]],
  ["Penghargaan", [
    ["Finalis UI/UX Technotainment", "2024 dan 2025."],
  ]],
] as const;

export default function Tentang() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-4xl font-semibold">Tentang saya</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        Saya Erlangga, developer dengan latar UI/UX. Saya terbiasa memikirkan pengguna sejak desain, lalu mewujudkannya menjadi aplikasi web dan otomasi AI.
      </p>
      {bagian.map(([judul, daftar]) => (
        <section key={judul} className="mt-12">
          <h2 className="text-2xl font-semibold">{judul}</h2>
          <ul className="mt-4 border-l border-border">
            {daftar.map(([nama, ket]) => (
              <li key={nama} className="py-3 pl-6">
                <h3 className="font-semibold">{nama}</h3>
                <p className="text-muted-foreground">{ket}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
