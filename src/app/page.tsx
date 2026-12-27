import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

const skills = ["Next.js", "React", "FastAPI", "PostgreSQL", "n8n", "UI/UX"];
const stats = [
  ["8 bulan", "di Artavista Karya Teknologi"],
  ["5 periode", "asisten laboratorium"],
  ["2×", "finalis UI/UX Technotainment"],
];
const proyek = [
  ["Aksa Analitika", "Platform business intelligence untuk memantau performa bisnis, menganalisis tren, dan forecasting."],
  ["JoReel", "Mengubah klip mentah dari dapur menjadi video Reels lengkap dengan naskah, suara, dan caption."],
];
const card = "rounded-[2.5rem] border border-border bg-card p-8";

export default function Home() {
  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 md:grid-cols-3">
      <section className={`${card} rounded-tr-[4rem] md:col-span-2 md:p-12`}
        style={{ backgroundImage: "radial-gradient(circle at 100% 85%, rgba(232,163,61,.28), transparent 45%), radial-gradient(circle at 35% 115%, rgba(96,110,190,.22), transparent 50%)" }}>
        <p className="flex items-center gap-2 text-sm text-foreground/70">
          <span className="size-2 rounded-full bg-green-500" />
          Terbuka untuk kerja, magang & freelance · Surabaya–Sidoarjo
        </p>
        <h1 className="mt-8 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          Full-Stack Developer & AI Automation
        </h1>
        <p className="mt-5 max-w-lg leading-relaxed text-foreground/60">
          Saya merancang dan membangun aplikasi web serta otomasi AI yang membantu pekerjaan lebih efisien, mulai dari desain antarmuka hingga deploy.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
          {skills.map((s) => <li key={s} className="rounded-full border border-border px-3 py-1">{s}</li>)}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
          <a href="#proyek" className="flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-primary-foreground">Lihat Proyek <ArrowRight size={18} /></a>
          <a href="mailto:anggasatrya007@gmail.com" className="flex items-center gap-2 rounded-2xl bg-foreground/10 px-5 py-3"><Mail size={18} /> Email</a>
          <a href="https://github.com/ErlanggaSatrya7" className="rounded-2xl bg-foreground/10 px-5 py-3">GitHub</a>
          <a href="https://www.linkedin.com/in/erlangga-satrya-husada/" className="rounded-2xl bg-foreground/10 px-5 py-3">LinkedIn</a>
        </div>
      </section>

      <div className="relative min-h-[28rem] overflow-hidden rounded-[2.5rem] rounded-tr-[5rem] bg-[#6b0f1a]">
        <Image src="/foto.jpg" alt="Foto Erlangga Satrya Husada" fill priority
          sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
      </div>

      <section className={`${card} grid gap-6 md:col-span-3 md:grid-cols-3`}>
        {stats.map(([angka, ket]) => (
          <div key={ket}>
            <p className="text-4xl font-semibold">{angka}</p>
            <p className="mt-1 text-sm text-foreground/60">{ket}</p>
          </div>
        ))}
      </section>

      <h2 id="proyek" className="mt-6 text-3xl font-semibold md:col-span-3">Proyek unggulan</h2>
      <div className="grid gap-6 md:col-span-3 md:grid-cols-2">
        {proyek.map(([nama, ket]) => (
          <Link key={nama} href={`/proyek#${nama.split(" ")[0].toLowerCase()}`} className={card}>
            <div className="aspect-video rounded-2xl bg-cover bg-top" style={{ backgroundImage: `url(/proyek/${nama.split(" ")[0].toLowerCase()}.png), linear-gradient(135deg, #ffd451, #8a1c2b)` }} />
            <h3 className="mt-5 text-2xl font-semibold">{nama}</h3>
            <p className="mt-2 text-foreground/60">{ket}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}





