import Link from "next/link";
import { Download } from "lucide-react";

const menu = [
    ["Beranda", "/"],
    ["Tentang", "/tentang"],
    ["Proyek", "/proyek"],
    ["Kegiatan", "/kegiatan"],
    ["Jasa", "/jasa"],
    ["Kontak", "/kontak"],
];

export function Navbar() {
    return (
        <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5">
            <Link href="/" className="font-bold">Erlangga Satrya</Link>
            <nav className="order-last flex w-full gap-5 overflow-x-auto text-sm text-muted-foreground md:order-none md:w-auto">
                {menu.map(([label, href]) => (
                    <Link key={href} href={href} className="hover:text-foreground">{label}</Link>
                ))}
            </nav>
            <a href="/cv-erlangga.pdf" download className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                <Download size={16} /> CV
            </a>
        </header>
    );
}