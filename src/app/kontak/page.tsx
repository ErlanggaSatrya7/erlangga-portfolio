const kontak = [
  ["Email", "anggasatrya007@gmail.com", "mailto:anggasatrya007@gmail.com"],
  ["LinkedIn", "erlangga-satrya-husada", "https://www.linkedin.com/in/erlangga-satrya-husada/"],
  ["GitHub", "ErlanggaSatrya7", "https://github.com/ErlanggaSatrya7"],
];

export default function Kontak() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-4xl font-semibold">Mari ngobrol</h1>
      <p className="mt-4 text-lg text-muted-foreground">Terbuka untuk kerja, magang, dan freelance.</p>
      <ul className="mt-8 border-t border-border">
        {kontak.map(([nama, teks, url]) => (
          <li key={nama} className="border-b border-border">
            <a href={url} className="flex flex-wrap justify-between gap-2 py-5 hover:opacity-70">
              <span className="font-semibold">{nama}</span>
              <span className="text-muted-foreground">{teks}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
