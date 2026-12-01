export const categories = [
  { id: "transportation", label: "Transportation & Mobility", short: "Mobility", color: "#8f2944" },
  { id: "policy", label: "Policy & Evaluation", short: "Policy", color: "#e28a51" },
  { id: "infrastructure", label: "Infrastructure & GIS", short: "Infrastructure", color: "#267c83" },
  { id: "regional", label: "Regional Development", short: "Regional", color: "#8862a6" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export type ProjectKind = "spatial" | "policy" | "concept" | "survey" | "data" | "system";

export type Project = {
  id: string;
  title: string;
  category: CategoryId;
  kind: ProjectKind;
  location: string;
  year: string;
  summary: string;
  role: string;
  deliverable: string;
  coordinates: [number, number];
  image: "route" | "policy" | "coast" | "survey" | "chart" | "system";
};

// Semua entri di bawah adalah konten demonstrasi. Ganti dengan proyek dan CV asli.
export const projects: Project[] = [
  {
    id: "jakarta-mobility",
    title: "Konektivitas Kawasan Metropolitan",
    category: "transportation",
    kind: "spatial",
    location: "Jakarta",
    year: "2025",
    summary: "Eksplorasi koridor perjalanan, akses transit, dan titik perpindahan moda untuk membaca peluang konektivitas kota.",
    role: "Analisis spasial & mobilitas",
    deliverable: "Peta interaktif / GeoJSON",
    coordinates: [106.8272, -6.1754],
    image: "route",
  },
  {
    id: "bandung-policy",
    title: "Evaluasi Kebijakan Ruang Publik",
    category: "policy",
    kind: "policy",
    location: "Bandung",
    year: "2025",
    summary: "Kerangka evaluasi untuk menilai akses, pemanfaatan, dan kualitas ruang publik di tingkat kota.",
    role: "Kajian kebijakan",
    deliverable: "Laporan / publikasi PDF",
    coordinates: [107.6191, -6.9175],
    image: "policy",
  },
  {
    id: "semarang-resilience",
    title: "Konsep Kawasan Pesisir Tangguh",
    category: "regional",
    kind: "concept",
    location: "Semarang",
    year: "2024",
    summary: "Konsep penataan kawasan pesisir yang menghubungkan ruang publik, infrastruktur, dan adaptasi lingkungan.",
    role: "Konsep perencanaan",
    deliverable: "Visualisasi kawasan 3D",
    coordinates: [110.4203, -6.9667],
    image: "coast",
  },
  {
    id: "yogyakarta-survey",
    title: "Observasi Kawasan Perkotaan",
    category: "regional",
    kind: "survey",
    location: "Yogyakarta",
    year: "2024",
    summary: "Dokumentasi lapangan untuk memahami aktivitas, karakter jalan, dan pengalaman pengguna ruang.",
    role: "Survei & dokumentasi",
    deliverable: "Galeri lapangan",
    coordinates: [110.3695, -7.7956],
    image: "survey",
  },
  {
    id: "surabaya-data",
    title: "Indikator Akses Layanan Kota",
    category: "policy",
    kind: "data",
    location: "Surabaya",
    year: "2023",
    summary: "Dashboard indikator untuk menyusun gambaran awal pemerataan akses layanan di berbagai kecamatan.",
    role: "Analisis data & visualisasi",
    deliverable: "Grafik / tabel ringkasan",
    coordinates: [112.7521, -7.2575],
    image: "chart",
  },
  {
    id: "makassar-gis",
    title: "Portal Data Infrastruktur Wilayah",
    category: "infrastructure",
    kind: "system",
    location: "Makassar",
    year: "2023",
    summary: "Rancangan antarmuka untuk menelusuri aset infrastruktur dan informasi geospasial lintas wilayah.",
    role: "Pengembangan sistem GIS",
    deliverable: "Website / screenshot sistem",
    coordinates: [119.4124, -5.1477],
    image: "system",
  },
];

export const profile = {
  name: "Nama Anda",
  title: "Urban & Regional Planner",
  location: "Indonesia",
  summary: "Saya bekerja di persimpangan perencanaan wilayah, data spasial, dan kebijakan publik—menerjemahkan temuan yang kompleks menjadi langkah yang bisa dipahami dan dijalankan.",
  education: [
    { degree: "Program Studi Perencanaan Wilayah dan Kota", school: "Nama universitas", period: "Tahun masuk — tahun lulus" },
  ],
  work: [
    { role: "Posisi / peran profesional", organization: "Nama organisasi", period: "Periode kerja", description: "Tuliskan lingkup pekerjaan, kontribusi utama, dan hasil yang dapat dibagikan." },
    { role: "Posisi / peran sebelumnya", organization: "Nama organisasi", period: "Periode kerja", description: "Tambahkan pengalaman yang paling relevan dengan tujuan kariermu." },
  ],
  organization: [
    { role: "Peran organisasi", organization: "Nama komunitas atau organisasi", period: "Periode" },
  ],
  certifications: ["Sertifikasi profesional", "Pelatihan GIS / analisis data"],
  skills: ["Urban Planning", "Spatial Analysis", "GIS", "Policy Evaluation", "Data Visualization", "Stakeholder Engagement"],
  interests: ["Kota inklusif", "Mobilitas berkelanjutan", "Pembangunan regional"],
};
