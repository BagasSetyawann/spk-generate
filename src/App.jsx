import React, { useState, useMemo } from "react";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileSpreadsheet,
  FileText,
  Plus,
  Trash2,
  Printer,
  Download,
  Upload,
  Search,
  Bell,
  Menu,
  X,
  CreditCard,
  MapPin,
  ActivitySquare,
  Wallet,
} from "lucide-react";

// --- MOCK DATA ---
const MOCK_MITRA = [
  {
    id: 1,
    nama: "Gusti Putu Widiana",
    asalKecamatan: "010 SAUSU",
    noRekening: "7123456789",
    namaRekening: "GUSTI PUTU WIDIANA",
  },
  {
    id: 2,
    nama: "Hasni",
    asalKecamatan: "064 ONGKA MALINO",
    noRekening: "7987654321",
    namaRekening: "HASNI",
  },
  {
    id: 3,
    nama: "Budi Santoso",
    asalKecamatan: "020 PARIGI",
    noRekening: "1234567890",
    namaRekening: "BUDI SANTOSO",
  },
];

const MOCK_KEGIATAN = [
  { id: 1, nama: "KSA PADI", tim: "Tim Produksi", tarif: 55000 },
  { id: 2, nama: "UBINAN PADI", tim: "Tim Produksi", tarif: 110000 },
  { id: 3, nama: "Pemutakhiran Susenas", tim: "Tim Sosial", tarif: 25000 },
  { id: 4, nama: "SHPB Mingguan", tim: "Tim Statistik Harga", tarif: 30000 },
];

const MOCK_MATRIKS = [
  { id: 1, bulan: "Januari 2026", mitraId: 1, kegiatanId: 1, volume: 4 },
  { id: 2, bulan: "Januari 2026", mitraId: 1, kegiatanId: 3, volume: 10 },
  { id: 3, bulan: "Januari 2026", mitraId: 3, kegiatanId: 4, volume: 4 },
  { id: 4, bulan: "Februari 2026", mitraId: 2, kegiatanId: 2, volume: 2 },
];

const BULAN_LIST = [
  "Januari 2026",
  "Februari 2026",
  "Maret 2026",
  "April 2026",
  "Mei 2026",
  "Juni 2026",
];

const formatRp = (angka) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka || 0);

const parseCSV = (text) => {
  const lines = text.split("\n");
  const headers = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
  const data = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const values = lines[i]
      .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
      .map((v) => v.trim().replace(/"/g, ""));
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index] !== undefined ? values[index] : "";
    });
    data.push(row);
  }
  return data;
};

const downloadFileCSV = (templateData, filename) => {
  let csvContent =
    "data:text/csv;charset=utf-8," +
    templateData.map((e) => e.join(",")).join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// ==========================================
// KOMPONEN: DASHBOARD OVERVIEW
// ==========================================
const DashboardOverview = ({ mitras, kegiatans, matriks }) => {
  const [selectedBulan, setSelectedBulan] = useState(BULAN_LIST[0]);

  const filteredMatriks = matriks.filter((m) => m.bulan === selectedBulan);

  const totalAnggaran = filteredMatriks.reduce((sum, item) => {
    const keg = kegiatans.find((k) => k.id === item.kegiatanId);
    return sum + (keg ? keg.tarif * item.volume : 0);
  }, 0);

  const activePetugasCount = new Set(filteredMatriks.map((m) => m.mitraId))
    .size;
  const activeKegiatanCount = new Set(filteredMatriks.map((m) => m.kegiatanId))
    .size;

  return (
    <div className="p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
            Dashboard Overview
          </h2>
          <p className="text-slate-500 mt-1">
            Ringkasan aktivitas dan anggaran penugasan.
          </p>
        </div>
        <select
          className="bg-white border border-slate-200 text-slate-700 font-medium py-2 px-4 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          value={selectedBulan}
          onChange={(e) => setSelectedBulan(e.target.value)}
        >
          {BULAN_LIST.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wallet size={80} />
          </div>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Total Anggaran ({selectedBulan})
          </p>
          <h3 className="text-3xl font-bold text-slate-800">
            {formatRp(totalAnggaran)}
          </h3>
          <p className="text-xs text-emerald-500 font-medium mt-2 flex items-center">
            <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full mr-2">
              Calculated
            </span>
            Otomatis dari Matriks
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Users size={80} />
          </div>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Petugas Aktif
          </p>
          <h3 className="text-3xl font-bold text-slate-800">
            {activePetugasCount}{" "}
            <span className="text-lg font-medium text-slate-400">
              / {mitras.length} Total
            </span>
          </h3>
          <p className="text-xs text-blue-500 font-medium mt-2 flex items-center">
            Diberi tugas bulan ini
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ActivitySquare size={80} />
          </div>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Kegiatan Berjalan
          </p>
          <h3 className="text-3xl font-bold text-slate-800">
            {activeKegiatanCount}{" "}
            <span className="text-lg font-medium text-slate-400">
              / {kegiatans.length} Total
            </span>
          </h3>
          <p className="text-xs text-purple-500 font-medium mt-2 flex items-center">
            Survei & Sensus aktif
          </p>
        </div>
      </div>

      {/* Quick Access Area */}
      <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-10">
          <FileText size={200} />
        </div>
        <h3 className="text-xl font-bold mb-2">Siap Mencetak SPK?</h3>
        <p className="text-slate-300 max-w-xl mb-6">
          Pastikan seluruh data matriks untuk bulan terpilih sudah final. SPK
          akan di-generate secara otomatis berdasarkan volume dan tarif kegiatan
          masing-masing petugas.
        </p>
        <button
          onClick={() => document.getElementById("nav-spk").click()}
          className="bg-blue-500 hover:bg-blue-400 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center"
        >
          <Printer size={18} className="mr-2" /> Menuju Menu SPK
        </button>
      </div>
    </div>
  );
};

// ==========================================
// KOMPONEN: DATA MITRA
// ==========================================
const MitraView = ({ mitras, setMitras }) => {
  const [formData, setFormData] = useState({
    nama: "",
    asalKecamatan: "",
    noRekening: "",
    namaRekening: "",
  });
  const [searchTerm, setSearchTerm] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.nama) return;
    setMitras([...mitras, { ...formData, id: Date.now() }]);
    setFormData({
      nama: "",
      asalKecamatan: "",
      noRekening: "",
      namaRekening: "",
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Hapus mitra ini?"))
      setMitras(mitras.filter((m) => m.id !== id));
  };

  const handleCSVUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = parseCSV(evt.target.result);
        let newMitras = [];
        data.forEach((row, index) => {
          if (!row.Nama_Petugas) return;
          const exists =
            mitras.find(
              (m) => m.nama.toLowerCase() === row.Nama_Petugas.toLowerCase(),
            ) ||
            newMitras.find(
              (m) => m.nama.toLowerCase() === row.Nama_Petugas.toLowerCase(),
            );
          if (!exists) {
            newMitras.push({
              id: Date.now() + index,
              nama: row.Nama_Petugas,
              asalKecamatan: row.Kecamatan || "-",
              noRekening: row.No_Rekening || "-",
              namaRekening: row.Nama_Rekening || row.Nama_Petugas,
            });
          }
        });
        setMitras([...mitras, ...newMitras]);
        alert(`Berhasil menambahkan ${newMitras.length} Petugas baru!`);
      } catch (err) {
        alert("Gagal membaca CSV Mitra.");
      }
      e.target.value = null;
    };
    reader.readAsText(file);
  };

  const filteredMitras = mitras.filter((m) =>
    m.nama.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="p-6 md:p-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            Database Mitra
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Kelola data personal dan rekening petugas lapangan.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari nama..."
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none w-full lg:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() =>
              downloadFileCSV(
                [
                  ["Nama_Petugas", "Kecamatan", "No_Rekening", "Nama_Rekening"],
                  ["Budi Santoso", "010 SAUSU", "7123456789", "BUDI SANTOSO"],
                ],
                "Template_Data_Mitra.csv",
              )
            }
            className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50 flex items-center transition shadow-sm"
          >
            <Download size={16} className="mr-2" /> Template
          </button>
          <div className="relative">
            <input
              type="file"
              accept=".csv"
              onChange={handleCSVUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <button className="bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-700 flex items-center transition shadow-sm pointer-events-none">
              <Upload size={16} className="mr-2" /> Import CSV
            </button>
          </div>
        </div>
      </div>

      {/* Modern Form */}
      <form
        onSubmit={handleAdd}
        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 items-end relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Nama Lengkap
          </label>
          <input
            required
            type="text"
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
            placeholder="Sesuai KTP"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Kecamatan
          </label>
          <input
            required
            type="text"
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.asalKecamatan}
            onChange={(e) =>
              setFormData({ ...formData, asalKecamatan: e.target.value })
            }
            placeholder="010 SAUSU"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            No Rekening
          </label>
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.noRekening}
            onChange={(e) =>
              setFormData({ ...formData, noRekening: e.target.value })
            }
            placeholder="00000"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            A.N Rekening
          </label>
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.namaRekening}
            onChange={(e) =>
              setFormData({ ...formData, namaRekening: e.target.value })
            }
            placeholder="Nama di buku"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white p-2.5 rounded-lg font-medium flex items-center justify-center hover:bg-blue-700 transition w-full shadow-sm"
        >
          <Plus size={18} className="mr-1" /> Simpan Mitra
        </button>
      </form>

      {/* Cards Layout for Data instead of boring tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredMitras.map((m) => (
          <div
            key={m.id}
            className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mr-3">
                  {m.nama.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{m.nama}</h3>
                  <p className="text-xs text-slate-500 flex items-center mt-0.5">
                    <MapPin size={12} className="mr-1" /> {m.asalKecamatan}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDelete(m.id)}
                className="text-slate-300 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <div className="flex items-center text-sm text-slate-600 mb-1">
                <CreditCard size={14} className="mr-2 text-slate-400" />
                <span className="font-mono">{m.noRekening}</span>
              </div>
              <div className="text-xs text-slate-500 pl-6">
                a.n{" "}
                <span className="font-semibold text-slate-700 uppercase">
                  {m.namaRekening}
                </span>
              </div>
            </div>
          </div>
        ))}
        {filteredMitras.length === 0 && (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl text-slate-400">
            <Users size={40} className="mx-auto mb-3 opacity-20" />
            <p>Tidak ada data mitra ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// KOMPONEN: DATA KEGIATAN
// ==========================================
const KegiatanView = ({ kegiatans, setKegiatans }) => {
  const [formData, setFormData] = useState({
    nama: "",
    tim: "Tim Produksi",
    tarif: "",
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.tarif) return;
    setKegiatans([
      ...kegiatans,
      { ...formData, id: Date.now(), tarif: Number(formData.tarif) },
    ]);
    setFormData({ nama: "", tim: "Tim Produksi", tarif: "" });
  };

  const handleCSVUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = parseCSV(evt.target.result);
        let newKegiatans = [];
        data.forEach((row, index) => {
          if (!row.Nama_Kegiatan) return;
          const exists =
            kegiatans.find(
              (k) => k.nama.toLowerCase() === row.Nama_Kegiatan.toLowerCase(),
            ) ||
            newKegiatans.find(
              (k) => k.nama.toLowerCase() === row.Nama_Kegiatan.toLowerCase(),
            );
          if (!exists) {
            newKegiatans.push({
              id: Date.now() + index,
              nama: row.Nama_Kegiatan,
              tim: row.Tim || "Umum",
              tarif: Number(row.Tarif) || 0,
            });
          }
        });
        setKegiatans([...kegiatans, ...newKegiatans]);
        alert(`Berhasil menambahkan ${newKegiatans.length} Kegiatan baru!`);
      } catch (err) {
        alert("Gagal membaca CSV Kegiatan.");
      }
      e.target.value = null;
    };
    reader.readAsText(file);
  };

  const colors = {
    "Tim Produksi": "bg-emerald-100 text-emerald-700",
    "Tim Sosial": "bg-blue-100 text-blue-700",
    "Tim Distribusi": "bg-amber-100 text-amber-700",
    "Tim Statistik Harga": "bg-purple-100 text-purple-700",
    Umum: "bg-slate-100 text-slate-700",
  };

  return (
    <div className="p-6 md:p-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            Katalog Kegiatan
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Standar tarif dan pengelompokan tim.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() =>
              downloadFileCSV(
                [
                  ["Nama_Kegiatan", "Tim", "Tarif"],
                  ["KSA PADI", "Tim Produksi", "55000"],
                ],
                "Template_Data_Kegiatan.csv",
              )
            }
            className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50 flex items-center transition shadow-sm"
          >
            <Download size={16} className="mr-2" /> Template
          </button>
          <div className="relative">
            <input
              type="file"
              accept=".csv"
              onChange={handleCSVUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <button className="bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-700 flex items-center transition shadow-sm pointer-events-none">
              <Upload size={16} className="mr-2" /> Import CSV
            </button>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8 grid grid-cols-1 md:grid-cols-4 gap-5 items-end relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Nama Kegiatan
          </label>
          <input
            required
            type="text"
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            value={formData.nama}
            onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
            placeholder="Contoh: KSA Padi"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Kelompok Tim
          </label>
          <select
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            value={formData.tim}
            onChange={(e) => setFormData({ ...formData, tim: e.target.value })}
          >
            <option>Tim Produksi</option>
            <option>Tim Sosial</option>
            <option>Tim Distribusi</option>
            <option>Tim Statistik Harga</option>
            <option>Tim Nerwilis</option>
            <option>Tim IPDS</option>
            <option>Umum</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Tarif Satuan (Rp)
          </label>
          <input
            required
            type="number"
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            value={formData.tarif}
            onChange={(e) =>
              setFormData({ ...formData, tarif: e.target.value })
            }
            placeholder="0"
          />
        </div>
        <button
          type="submit"
          className="bg-emerald-600 text-white p-2.5 rounded-lg font-medium flex items-center justify-center hover:bg-emerald-700 transition w-full shadow-sm"
        >
          <Plus size={18} className="mr-1" /> Simpan Kegiatan
        </button>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 font-semibold text-slate-600">
                Nama Kegiatan
              </th>
              <th className="p-4 font-semibold text-slate-600">Unit / Tim</th>
              <th className="p-4 font-semibold text-slate-600 text-right">
                Tarif per Volume
              </th>
              <th className="p-4 font-semibold text-slate-600 text-center w-20">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {kegiatans.map((k) => (
              <tr
                key={k.id}
                className="hover:bg-slate-50/50 transition-colors group"
              >
                <td className="p-4 font-semibold text-slate-800">{k.nama}</td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors[k.tim] || colors["Umum"]}`}
                  >
                    {k.tim}
                  </span>
                </td>
                <td className="p-4 font-mono font-medium text-slate-600 text-right">
                  {formatRp(k.tarif)}
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => {
                      if (window.confirm("Hapus kegiatan?"))
                        setKegiatans(
                          kegiatans.filter((item) => item.id !== k.id),
                        );
                    }}
                    className="text-slate-300 hover:text-red-500 p-1.5 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {kegiatans.length === 0 && (
              <tr>
                <td colSpan="4" className="p-8 text-center text-slate-400">
                  Belum ada katalog kegiatan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ==========================================
// KOMPONEN: MATRIKS PENUGASAN
// ==========================================
const MatriksView = ({
  mitras,
  kegiatans,
  matriks,
  setMatriks,
  setMitras,
  setKegiatans,
}) => {
  const [selectedBulan, setSelectedBulan] = useState(BULAN_LIST[0]);
  const [formData, setFormData] = useState({
    mitraId: "",
    kegiatanId: "",
    volume: 1,
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.mitraId || !formData.kegiatanId || !formData.volume) return;
    setMatriks([
      ...matriks,
      {
        id: Date.now(),
        bulan: selectedBulan,
        mitraId: Number(formData.mitraId),
        kegiatanId: Number(formData.kegiatanId),
        volume: Number(formData.volume),
      },
    ]);
    setFormData({ ...formData, kegiatanId: "", volume: 1 });
  };

  const handleCSVUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = parseCSV(evt.target.result);
        let currentMitras = [...mitras];
        let currentKegiatans = [...kegiatans];
        let newMatriksEntries = [];

        data.forEach((row, index) => {
          if (!row.Nama_Petugas || !row.Nama_Kegiatan) return;

          let mitraId;
          const existingMitra = currentMitras.find(
            (m) => m.nama.toLowerCase() === row.Nama_Petugas.toLowerCase(),
          );
          if (existingMitra) mitraId = existingMitra.id;
          else {
            mitraId = Date.now() + index;
            currentMitras.push({
              id: mitraId,
              nama: row.Nama_Petugas,
              asalKecamatan: "-",
              noRekening: "-",
              namaRekening: row.Nama_Petugas,
            });
          }

          let kegiatanId;
          const existingKegiatan = currentKegiatans.find(
            (k) => k.nama.toLowerCase() === row.Nama_Kegiatan.toLowerCase(),
          );
          if (existingKegiatan) kegiatanId = existingKegiatan.id;
          else {
            kegiatanId = Date.now() + index + 10000;
            currentKegiatans.push({
              id: kegiatanId,
              nama: row.Nama_Kegiatan,
              tim: "Umum",
              tarif: 0,
            });
          }

          newMatriksEntries.push({
            id: Date.now() + index + 20000,
            bulan: row.Bulan || selectedBulan,
            mitraId,
            kegiatanId,
            volume: Number(row.Volume) || 1,
          });
        });

        setMitras(currentMitras);
        setKegiatans(currentKegiatans);
        setMatriks([...matriks, ...newMatriksEntries]);
        alert(`Berhasil mengimpor ${newMatriksEntries.length} penugasan!`);
        e.target.value = null;
      } catch (error) {
        alert("Gagal membaca file CSV Matriks.");
      }
    };
    reader.readAsText(file);
  };

  const filteredMatriks = matriks.filter((m) => m.bulan === selectedBulan);
  const totalAnggaran = filteredMatriks.reduce(
    (sum, item) =>
      sum +
      (kegiatans.find((k) => k.id === item.kegiatanId)?.tarif || 0) *
        item.volume,
    0,
  );

  return (
    <div className="p-6 md:p-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            Matriks Alokasi Beban
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Distribusikan volume kegiatan kepada petugas bulanan.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          <select
            className="border-none bg-transparent font-bold text-slate-700 outline-none cursor-pointer"
            value={selectedBulan}
            onChange={(e) => setSelectedBulan(e.target.value)}
          >
            {BULAN_LIST.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Upload Box */}
          <div className="bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="font-bold text-lg flex items-center">
                  <FileSpreadsheet className="mr-2" size={20} /> Import Cepat
                  (CSV)
                </h3>
                <p className="text-indigo-100 text-sm mt-1 max-w-sm">
                  Unggah CSV berisi kolom: Bulan, Nama_Petugas, Nama_Kegiatan,
                  dan Volume. Sistem akan menghitung tarif otomatis.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <button
                  onClick={() =>
                    downloadFileCSV(
                      [
                        ["Bulan", "Nama_Petugas", "Nama_Kegiatan", "Volume"],
                        ["Januari 2026", "Budi Santoso", "KSA PADI", "4"],
                      ],
                      "Template_Matriks.csv",
                    )
                  }
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-semibold transition flex justify-center items-center"
                >
                  Template
                </button>
                <div className="relative">
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleCSVUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <button className="bg-white text-blue-600 hover:bg-slate-50 px-6 py-2 rounded-xl text-sm font-bold transition flex justify-center items-center w-full shadow-sm pointer-events-none">
                    <Upload size={16} className="mr-2" /> Unggah Data
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Manual Entry */}
          <form
            onSubmit={handleAdd}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-5 items-end"
          >
            <div className="md:col-span-3 pb-2 border-b border-slate-50">
              <h3 className="text-sm font-bold text-slate-700">Entri Manual</h3>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Petugas
              </label>
              <select
                required
                className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.mitraId}
                onChange={(e) =>
                  setFormData({ ...formData, mitraId: e.target.value })
                }
              >
                <option value="">-- Pilih --</option>
                {mitras.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nama}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Kegiatan
              </label>
              <select
                required
                className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.kegiatanId}
                onChange={(e) =>
                  setFormData({ ...formData, kegiatanId: e.target.value })
                }
              >
                <option value="">-- Pilih --</option>
                {kegiatans.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.nama}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              <div className="w-1/2">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Vol
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.volume}
                  onChange={(e) =>
                    setFormData({ ...formData, volume: e.target.value })
                  }
                />
              </div>
              <button
                type="submit"
                className="w-1/2 bg-slate-800 text-white rounded-lg font-medium hover:bg-slate-700 transition flex items-center justify-center shadow-sm"
              >
                <Plus size={20} />
              </button>
            </div>
          </form>
        </div>

        {/* Summary Side */}
        <div className="bg-slate-800 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-slate-400 font-medium text-sm mb-1 uppercase tracking-wider">
              Estimasi Penyerapan
            </h3>
            <div className="text-4xl font-light tracking-tight mt-2 text-emerald-400">
              {formatRp(totalAnggaran)}
            </div>
            <p className="text-xs text-slate-500 mt-3 border-t border-slate-700 pt-3">
              Total honor yang akan dibayarkan berdasarkan matriks{" "}
              {selectedBulan}.
            </p>
          </div>
          <div className="mt-8 bg-slate-700/50 p-4 rounded-xl border border-slate-600">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Total Petugas Dilibatkan:</span>{" "}
              <span className="font-bold">
                {new Set(filteredMatriks.map((m) => m.mitraId)).size}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Total Baris Pekerjaan:</span>{" "}
              <span className="font-bold">{filteredMatriks.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="p-4 font-semibold text-slate-600">Petugas</th>
                <th className="p-4 font-semibold text-slate-600">Kegiatan</th>
                <th className="p-4 font-semibold text-slate-600 text-center">
                  Volume
                </th>
                <th className="p-4 font-semibold text-slate-600 text-right">
                  Tarif
                </th>
                <th className="p-4 font-semibold text-slate-600 text-right">
                  Subtotal
                </th>
                <th className="p-4 text-center w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMatriks.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-10 text-center text-slate-400">
                    Matriks kosong untuk bulan ini.
                  </td>
                </tr>
              ) : (
                filteredMatriks.map((item) => {
                  const mitra = mitras.find((m) => m.id === item.mitraId) || {};
                  const keg =
                    kegiatans.find((k) => k.id === item.kegiatanId) || {};
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="p-4 font-semibold text-slate-800">
                        {mitra.nama}
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-medium mr-2">
                          {keg.nama}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <span className="font-bold bg-white border border-slate-200 w-8 h-8 rounded-lg inline-flex items-center justify-center shadow-sm text-blue-600">
                          {item.volume}
                        </span>
                      </td>
                      <td className="p-4 text-right text-slate-500 font-mono text-xs">
                        {formatRp(keg.tarif)}
                      </td>
                      <td className="p-4 text-right font-mono font-bold text-emerald-600">
                        {formatRp((keg.tarif || 0) * item.volume)}
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() =>
                            setMatriks(matriks.filter((m) => m.id !== item.id))
                          }
                          className="text-slate-300 hover:text-red-500 p-1.5 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// KOMPONEN: GENERATE SPK
// ==========================================
const SPKView = ({ mitras, kegiatans, matriks }) => {
  const [selectedBulan, setSelectedBulan] = useState(BULAN_LIST[0]);
  const [selectedMitraId, setSelectedMitraId] = useState("");

  const targetMitra = mitras.find((m) => m.id === Number(selectedMitraId));
  const pekerjaanMitra = matriks
    .filter(
      (m) => m.bulan === selectedBulan && m.mitraId === Number(selectedMitraId),
    )
    .map((m) => {
      const keg = kegiatans.find((k) => k.id === m.kegiatanId);
      return {
        namaKegiatan: keg?.nama,
        volume: m.volume,
        satuan: "Dokumen",
        tarif: keg?.tarif,
        total: (keg?.tarif || 0) * m.volume,
      };
    });

  const totalGajiSPK = pekerjaanMitra.reduce((sum, job) => sum + job.total, 0);

  return (
    <div className="p-6 md:p-8">
      <div className="print:hidden flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex-1 w-full">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Periode SPK
          </label>
          <select
            className="w-full border border-slate-200 bg-slate-50 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700"
            value={selectedBulan}
            onChange={(e) => setSelectedBulan(e.target.value)}
          >
            {BULAN_LIST.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="flex-1 w-full">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Pilih Petugas
          </label>
          <select
            className="w-full border border-slate-200 bg-slate-50 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700"
            value={selectedMitraId}
            onChange={(e) => setSelectedMitraId(e.target.value)}
          >
            <option value="">-- Pilih Petugas --</option>
            {mitras.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nama}
              </option>
            ))}
          </select>
        </div>
        <button
          disabled={!targetMitra || pekerjaanMitra.length === 0}
          onClick={() => window.print()}
          className={`w-full lg:w-auto p-3 rounded-xl flex items-center justify-center font-bold transition-all shadow-sm ${!targetMitra || pekerjaanMitra.length === 0 ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200" : "bg-slate-900 text-white hover:bg-blue-600 hover:shadow-md"}`}
        >
          <Printer size={20} className="mr-2" /> Cetak Dokumen SPK
        </button>
      </div>

      {!targetMitra && (
        <div className="print:hidden flex flex-col items-center justify-center py-20 text-slate-400 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-200">
          <FileText size={64} className="mb-4 opacity-20" />
          <p className="text-lg font-medium">
            Pilih Petugas untuk menampilkan draft SPK.
          </p>
        </div>
      )}

      {targetMitra && pekerjaanMitra.length === 0 && (
        <div className="print:hidden flex flex-col items-center justify-center py-20 text-amber-500 bg-amber-50 rounded-3xl border border-amber-100">
          <p className="text-lg font-bold">Tidak Ada Pekerjaan</p>
          <p className="mt-1">
            Petugas {targetMitra.nama} belum dialokasikan beban tugas di matriks{" "}
            {selectedBulan}.
          </p>
        </div>
      )}

      {/* PAPER TEMPLATE (PRINT AND SCREEN) */}
      {targetMitra && pekerjaanMitra.length > 0 && (
        <div className="bg-white border shadow-xl mx-auto max-w-4xl p-10 md:p-16 text-black print:shadow-none print:border-none print:p-0 font-serif leading-relaxed">
          <div className="text-center border-b-2 border-black pb-4 mb-8">
            <h1 className="text-2xl font-bold uppercase tracking-wider">
              Badan Pusat Statistik
            </h1>
            <p className="text-sm uppercase mt-1">KABUPATEN / KOTA CONTOH</p>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-xl font-bold underline mb-2">
              SURAT PERJANJIAN KERJA MITRA STATISTIK
            </h2>
            <p className="text-sm font-medium">
              Nomor: BPS / SPK / {selectedMitraId.toString().slice(-4)} /{" "}
              {selectedBulan.replace(" ", "-").toUpperCase()}
            </p>
          </div>

          <div className="text-justify mb-6">
            <p>
              Pada hari ini, tanggal [Tanggal Cetak], kami yang bertanda tangan
              di bawah ini:
            </p>
          </div>

          <div className="mb-8 pl-4">
            <table className="w-full mb-6">
              <tbody>
                <tr>
                  <td className="w-8 align-top">1.</td>
                  <td className="w-40 align-top">Nama</td>
                  <td className="w-4 align-top">:</td>
                  <td>
                    <strong>[Nama Pejabat Pembuat Komitmen]</strong>
                  </td>
                </tr>
                <tr>
                  <td></td>
                  <td className="align-top">Jabatan</td>
                  <td className="align-top">:</td>
                  <td>Pejabat Pembuat Komitmen BPS Kabupaten/Kota</td>
                </tr>
                <tr>
                  <td></td>
                  <td colSpan="3" className="pt-3 text-justify">
                    Dalam hal ini bertindak untuk dan atas nama Badan Pusat
                    Statistik, selanjutnya disebut sebagai{" "}
                    <strong>PIHAK PERTAMA</strong>.
                  </td>
                </tr>
              </tbody>
            </table>

            <table className="w-full">
              <tbody>
                <tr>
                  <td className="w-8 align-top">2.</td>
                  <td className="w-40 align-top">Nama Lengkap</td>
                  <td className="w-4 align-top">:</td>
                  <td>
                    <strong>{targetMitra.nama}</strong>
                  </td>
                </tr>
                <tr>
                  <td></td>
                  <td className="align-top">Kecamatan Domisili</td>
                  <td className="align-top">:</td>
                  <td>{targetMitra.asalKecamatan}</td>
                </tr>
                <tr>
                  <td></td>
                  <td className="align-top">Rekening / Bank</td>
                  <td className="align-top">:</td>
                  <td>
                    {targetMitra.noRekening} (a.n {targetMitra.namaRekening})
                  </td>
                </tr>
                <tr>
                  <td></td>
                  <td colSpan="3" className="pt-3 text-justify">
                    Dalam hal ini bertindak untuk dan atas nama diri sendiri
                    sebagai Mitra Statistik, selanjutnya disebut sebagai{" "}
                    <strong>PIHAK KEDUA</strong>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-justify mb-4">
            <p>
              Kedua belah pihak telah sepakat untuk mengikatkan diri dalam
              Perjanjian Kerja Mitra Statistik untuk periode{" "}
              <strong>{selectedBulan}</strong> dengan rincian beban kegiatan dan
              upah sebagai berikut:
            </p>
          </div>

          <table className="w-full border-collapse border border-black mb-8">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black p-3 text-center w-12">No</th>
                <th className="border border-black p-3 text-center">
                  Nama Kegiatan
                </th>
                <th className="border border-black p-3 text-center w-28">
                  Volume
                </th>
                <th className="border border-black p-3 text-center w-36">
                  Honor Satuan
                </th>
                <th className="border border-black p-3 text-center w-36">
                  Total Honor
                </th>
              </tr>
            </thead>
            <tbody>
              {pekerjaanMitra.map((job, idx) => (
                <tr key={idx}>
                  <td className="border border-black p-3 text-center">
                    {idx + 1}
                  </td>
                  <td className="border border-black p-3 font-medium">
                    {job.namaKegiatan}
                  </td>
                  <td className="border border-black p-3 text-center">
                    {job.volume} {job.satuan}
                  </td>
                  <td className="border border-black p-3 text-right">
                    {formatRp(job.tarif)}
                  </td>
                  <td className="border border-black p-3 text-right font-bold">
                    {formatRp(job.total)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gray-200">
                <td
                  colSpan="4"
                  className="border border-black p-3 text-right font-bold"
                >
                  TOTAL PENGHASILAN PERIODE {selectedBulan.toUpperCase()}
                </td>
                <td className="border border-black p-3 text-right text-lg font-black">
                  {formatRp(totalGajiSPK)}
                </td>
              </tr>
            </tfoot>
          </table>

          <div className="text-justify mb-16">
            <p>
              Pembayaran akan dilakukan melalui transfer ke rekening PIHAK KEDUA
              setelah seluruh kewajiban pekerjaan diselesaikan dan diserahkan
              kepada PIHAK PERTAMA sesuai dengan batas waktu dan standar
              kualitas yang ditentukan.
            </p>
            <p className="mt-2">
              Demikian Surat Perjanjian Kerja ini dibuat dengan sebenar-benarnya
              untuk dilaksanakan dengan penuh tanggung jawab oleh kedua belah
              pihak.
            </p>
          </div>

          <div className="flex justify-between mt-10 print:break-inside-avoid">
            <div className="text-center w-64">
              <p className="mb-24">
                <strong>PIHAK KEDUA</strong>
              </p>
              <p className="underline font-bold text-lg">{targetMitra.nama}</p>
              <p>Mitra Statistik</p>
            </div>
            <div className="text-center w-64">
              <p className="mb-24">
                <strong>PIHAK PERTAMA</strong>
              </p>
              <p className="underline font-bold text-lg">[Nama PPK BPS]</p>
              <p>NIP. .........................</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// RENDER APP UTAMA & LAYOUT
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // States
  const [mitras, setMitras] = useState(MOCK_MITRA);
  const [kegiatans, setKegiatans] = useState(MOCK_KEGIATAN);
  const [matriks, setMatriks] = useState(MOCK_MATRIKS);

  const NavItem = ({ id, icon: Icon, label }) => (
    <button
      id={`nav-${id}`}
      onClick={() => {
        setActiveTab(id);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center px-4 py-3.5 rounded-xl transition-all font-medium ${activeTab === id ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"}`}
    >
      <Icon
        size={20}
        className={`mr-3 ${activeTab === id ? "text-white" : "text-slate-500"}`}
      />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-20 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside
        className={`fixed md:sticky top-0 z-30 w-72 h-screen bg-[#0f172a] text-slate-300 flex-shrink-0 flex flex-col transition-transform duration-300 ease-in-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"} print:hidden shadow-2xl md:shadow-none border-r border-slate-800`}
      >
        <div className="p-6 md:p-8 flex justify-between items-center">
          <div>
            <h1 className="text-white text-2xl font-bold tracking-tight flex items-center">
              <span className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-1.5 rounded-lg mr-3 shadow-lg shadow-blue-500/30">
                <LayoutDashboard size={22} />
              </span>
              Sistem SPK
            </h1>
            <p className="text-xs text-slate-500 mt-2 font-medium tracking-wide uppercase">
              Workspace Admin
            </p>
          </div>
          <button
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          <NavItem id="dashboard" icon={LayoutDashboard} label="Overview" />
          <div className="pt-4 pb-2 px-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
            Master Data
          </div>
          <NavItem id="mitra" icon={Users} label="Mitra / Petugas" />
          <NavItem id="kegiatan" icon={Briefcase} label="Katalog Kegiatan" />
          <div className="pt-4 pb-2 px-4 text-xs font-bold text-slate-600 uppercase tracking-wider">
            Transaksi
          </div>
          <NavItem
            id="matriks"
            icon={FileSpreadsheet}
            label="Matriks Alokasi"
          />
          <NavItem id="spk" icon={FileText} label="Generate SPK" />
        </nav>

        <div className="p-6 border-t border-slate-800">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
              A
            </div>
            <div className="ml-3">
              <p className="text-sm font-semibold text-white">Admin BPS</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* TOP HEADER */}
        <header className="bg-white border-b border-slate-200 h-16 md:h-20 flex-shrink-0 flex items-center justify-between px-4 md:px-8 print:hidden z-10">
          <div className="flex items-center">
            <button
              className="md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg mr-2"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center text-sm text-slate-500 font-medium">
              <span className="text-blue-600">Workspace</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="capitalize">{activeTab}</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-slate-400 hover:text-slate-600 transition-colors p-2 rounded-full hover:bg-slate-100">
              <Bell size={20} />
            </button>
          </div>
        </header>

        {/* SCROLLABLE PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto">
          {/* Style khusus untuk cetak halaman SPK dengan sempurna */}
          <style
            dangerouslySetInnerHTML={{
              __html: `
            @media print {
              body * { visibility: hidden; }
              .print\\:hidden { display: none !important; }
              main { overflow: visible !important; height: auto !important; }
              main > div { padding: 0 !important; overflow: visible !important; }
              .max-w-4xl { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
              .bg-white.border.shadow-xl.mx-auto, .bg-white.border.shadow-xl.mx-auto * { visibility: visible; }
              .bg-white.border.shadow-xl.mx-auto { position: absolute; left: 0; top: 0; width: 100%; }
            }
          `,
            }}
          />

          {/* TAB ROUTING */}
          {activeTab === "dashboard" && (
            <DashboardOverview
              mitras={mitras}
              kegiatans={kegiatans}
              matriks={matriks}
            />
          )}
          {activeTab === "mitra" && (
            <MitraView mitras={mitras} setMitras={setMitras} />
          )}
          {activeTab === "kegiatan" && (
            <KegiatanView kegiatans={kegiatans} setKegiatans={setKegiatans} />
          )}
          {activeTab === "matriks" && (
            <MatriksView
              mitras={mitras}
              kegiatans={kegiatans}
              matriks={matriks}
              setMatriks={setMatriks}
              setMitras={setMitras}
              setKegiatans={setKegiatans}
            />
          )}
          {activeTab === "spk" && (
            <SPKView mitras={mitras} kegiatans={kegiatans} matriks={matriks} />
          )}
        </div>
      </main>
    </div>
  );
}
