import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import Kartu from "@/components/Kartu";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

const hobi = ["Menyanyi", "Bermain Badminton", "Memasak"];

const rencana = [
  "Menuntaskan Kelas Industri UBIG sampai Semester 4",
  "Magang di perusahaan teknologi",
  "Bekerja sebagai Web Developer",
];

const jadwal = [
  { hari: "Senin", waktu: "19.00 - 20.00", kegiatan: "Membaca ulang modul" },
  { hari: "Rabu", waktu: "19.00 - 21.00", kegiatan: "Mengerjakan tugas praktik" },
  { hari: "Jumat", waktu: "19.30 - 20.30", kegiatan: "Merekam video dan menulis laporan" },
];

export default function Home()  {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Alena Elda Aprilia"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <div className="mt-10">
        <Kartu judul="Tentang Saya">
          <p>
            Saya tinggal di Blitar dan senang mencoba hal baru di dunia teknologi.
            Saya ingin bisa membuat website yang bermanfaat untuk sekolah dan UMKM di sekitar rumah.
          </p>
        </Kartu>
      </div>

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <Kartu judul="Hobi">
          <ul className="list-disc pl-5">
            {hobi.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Kartu>

        <Kartu judul="Cita-cita">
          <p>Menjadi Full Stack Web Developer.</p>
          <p className="mt-2">Langkah yang saya rencanakan:</p>
          <ol className="list-decimal pl-5 mt-2">
            {rencana.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Kartu>
      </section>

      <section className="mt-6">
        <Kartu judul="Keahlian">
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard
                key={skill.nama}
                nama={skill.nama}
                level={skill.level}
              />
            ))}
          </div>
          <p className="mt-4">
            Ada {skills.length} keahlian yang sedang saya kembangkan.
          </p>
        </Kartu>
      </section>

      <section className="mt-6">
        <Kartu judul="Jadwal Belajar">
          <p className="mb-3">Jadwal belajar mandiri setiap minggu</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-utama text-white">
                <tr>
                  <th className="border p-2">Hari</th>
                  <th className="border p-2">Waktu</th>
                  <th className="border p-2">Kegiatan</th>
                </tr>
              </thead>
              <tbody>
                {jadwal.map((item) => (
                  <tr key={item.hari}>
                    <td className="border p-2">{item.hari}</td>
                    <td className="border p-2">{item.waktu}</td>
                    <td className="border p-2">{item.kegiatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Kartu>
      </section>
    </main>
  );
}
