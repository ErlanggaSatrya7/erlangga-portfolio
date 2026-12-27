const proyek = [
  { id: "aksa", nama: "Aksa Analitika", cerita: "Platform business intelligence untuk memantau performa bisnis, menganalisis tren, dan forecasting.", peran: "", teknologi: "", hasil: "" },
  { id: "joreel", nama: "JoReel", cerita: "Pengguna mengunggah klip dapur dan menceritakan menunya, lalu JoReel menyusun video vertikal lengkap dengan naskah, suara, dan caption.", peran: "", teknologi: "", hasil: "" },
];

export default function Proyek() {
  return (
    <main className="mx-auto max-w-4xl space-y-20 px-4 py-10">
      {proyek.map((p) => (
        <article key={p.id} id={p.id} className="scroll-mt-8">
          <h2 className="text-4xl font-semibold">{p.nama}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.cerita}</p>
          <img src={`/proyek/${p.id}.png`} alt={`Tampilan ${p.nama}`} className="mt-6 w-full rounded-3xl border border-border" />
          {[["Peran saya", p.peran], ["Teknologi", p.teknologi], ["Hasil", p.hasil]].map(([judul, isi]) =>
            isi ? (
              <div key={judul} className="mt-6">
                <h3 className="font-semibold">{judul}</h3>
                <p className="text-muted-foreground">{isi}</p>
              </div>
            ) : null
          )}
        </article>
      ))}
    </main>
  );
}
