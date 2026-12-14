export type TechId =
  | "html"
  | "css"
  | "javascript"
  | "react"
  | "nextjs"
  | "typescript"
  | "nodejs"
  | "tailwind"
  | "git";

export interface SkillItem {
  id: TechId;
  name: string;
  category: string;
}

export interface ProjectItem {
  number: string;
  title: string;
  description: string;
  url?: string;
  tags: string[];
  variant: "uangku" | "kopisore" | "placeholder";
  isPlaceholder?: boolean;
}

export const PROFILE = {
  brand: "SaeAlfian",
  greeting: "Halo, Saya",
  name: "Muhammad Sae Alfian",
  role: "Programmer",
  badge: "PROGRAMMER & WEB DEVELOPER",
  headline: "Saya membangun solusi digital melalui kode dan kreativitas.",
  heroDescription:
    "Saya seorang programmer yang antusias dalam pengembangan web modern, fokus menciptakan antarmuka yang bersih, responsif, dan bermanfaat bagi pengguna.",
  aboutTitle: "Tentang Saya",
  aboutDescription:
    "Halo! Saya Muhammad Sae Alfian, seorang programmer yang memiliki ketertarikan dalam dunia teknologi dan pengembangan web. Saya senang mempelajari hal-hal baru, mengeksplorasi teknologi, serta membangun website dan aplikasi yang modern, fungsional, dan mudah digunakan. Saya terus mengembangkan kemampuan programming untuk menciptakan solusi digital yang bermanfaat.",
} as const;

export const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Saya", href: "#tentang-saya" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Proyek", href: "#proyek" },
  { label: "Kontak", href: "#kontak" },
] as const;

export const SKILLS: SkillItem[] = [
  { id: "html", name: "HTML", category: "Frontend" },
  { id: "css", name: "CSS", category: "Styling" },
  { id: "javascript", name: "JavaScript", category: "Bahasa Pemrograman" },
  { id: "react", name: "React.js", category: "Library UI" },
  { id: "nextjs", name: "Next.js", category: "Framework" },
  { id: "typescript", name: "TypeScript", category: "Type Safety" },
  { id: "nodejs", name: "Node.js", category: "Runtime" },
  { id: "tailwind", name: "Tailwind CSS", category: "Utility CSS" },
  { id: "git", name: "Git", category: "Version Control" },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    title: "UangKu",
    description:
      "Website landing page untuk aplikasi pencatatan keuangan pribadi yang membantu pengguna memantau pemasukan dan pengeluaran dengan tampilan modern dan mudah dipahami.",
    url: "https://uangku-landing.vercel.app/",
    tags: ["Web App", "Landing Page", "UI/UX"],
    variant: "uangku",
  },
  {
    number: "02",
    title: "Kopi Sore",
    description:
      "Website landing page kedai kopi dengan desain hangat dan responsif untuk menampilkan menu pilihan, informasi promo, serta profil brand secara menarik.",
    url: "https://kopi-sore-ten.vercel.app/",
    tags: ["Landing Page", "Responsif", "Brand"],
    variant: "kopisore",
  },
  {
    number: "03",
    title: "Proyek Berikutnya",
    description:
      "Slot ini disiapkan untuk karya dan eksperimen pengembangan web selanjutnya yang sedang dalam tahap perencanaan dan pengerjaan.",
    tags: ["Segera Hadir"],
    variant: "placeholder",
    isPlaceholder: true,
  },
];

export const CONTACT = {
  eyebrow: "MARI TERHUBUNG",
  title: "Mari Bekerja Sama!",
  description:
    "Jika Anda memiliki pertanyaan atau ingin berdiskusi mengenai teknologi, programming, atau proyek pengembangan web, jangan ragu untuk menghubungi saya.",
  email: "saepian04@gmail.com",
  github: "https://github.com/saealfian",
  linkedin:
    "https://www.linkedin.com/in/muhammad-sae-alfian-alfian-041a54381/",
} as const;
