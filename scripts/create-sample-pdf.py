from pathlib import Path


def escaped(text):
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


lines = [
    ("POLICY BRIEF / ILLUSTRATIVE SAMPLE", 50, 760, 11, "0.55 0.16 0.28"),
    ("Ruang Publik untuk Semua", 50, 705, 28, "0.22 0.18 0.20"),
    ("Contoh dokumen untuk prototipe portfolio project atlas.", 50, 672, 12, "0.42 0.39 0.40"),
    ("Latar Belakang", 50, 605, 16, "0.55 0.16 0.28"),
    ("Ruang publik yang mudah diakses mendukung aktivitas sehari-hari", 50, 576, 12, "0.27 0.25 0.26"),
    ("dan memperkuat hubungan sosial di lingkungan perkotaan.", 50, 558, 12, "0.27 0.25 0.26"),
    ("Kerangka Evaluasi", 50, 505, 16, "0.55 0.16 0.28"),
    ("1. Aksesibilitas dan konektivitas", 50, 474, 12, "0.27 0.25 0.26"),
    ("2. Kenyamanan dan rasa aman", 50, 453, 12, "0.27 0.25 0.26"),
    ("3. Aktivitas dan penggunaan ruang", 50, 432, 12, "0.27 0.25 0.26"),
    ("4. Pengelolaan dan perawatan", 50, 411, 12, "0.27 0.25 0.26"),
    ("Catatan", 50, 350, 16, "0.55 0.16 0.28"),
    ("Semua isi halaman ini hanya demonstrasi. Ganti dengan publikasi asli", 50, 320, 12, "0.27 0.25 0.26"),
    ("sebelum portfolio digunakan untuk melamar pekerjaan.", 50, 302, 12, "0.27 0.25 0.26"),
]

stream = "0.55 0.16 0.28 rg 50 728 490 3 re f\n"
for text, x, y, size, color in lines:
    stream += f"BT /F1 {size} Tf {color} rg {x} {y} Td ({escaped(text)}) Tj ET\n"
stream += "0.85 0.81 0.82 rg 50 85 490 1 re f\n"
stream += "BT /F1 10 Tf 0.60 0.55 0.57 rg 50 67 Td (PORTFOLIO SAMPLE - NOT A REAL PUBLICATION) Tj ET\n"

objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    f"<< /Length {len(stream.encode('latin-1'))} >>\nstream\n{stream}endstream",
]

pdf = bytearray(b"%PDF-1.4\n")
offsets = [0]
for number, obj in enumerate(objects, 1):
    offsets.append(len(pdf))
    pdf.extend(f"{number} 0 obj\n{obj}\nendobj\n".encode("latin-1"))
xref = len(pdf)
pdf.extend(f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode("ascii"))
for offset in offsets[1:]:
    pdf.extend(f"{offset:010d} 00000 n \n".encode("ascii"))
pdf.extend(f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode("ascii"))
Path("public/sample-policy-brief.pdf").write_bytes(pdf)
