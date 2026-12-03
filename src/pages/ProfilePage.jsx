import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  BadgeCheck,
  BookOpen,
  GraduationCap,
  MapPin,
  Upload,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react'
import { profileData } from '../data/profileData'

export default function ProfilePage() {
  const [imgSrc, setImgSrc] = useState(profileData.photoPath)
  const [customPreviewName, setCustomPreviewName] = useState('')

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const objectUrl = URL.createObjectURL(file)
    setImgSrc(objectUrl)
    setCustomPreviewName(file.name)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
          <User className="h-3.5 w-3.5" />
          Identitas Pembuat Website &amp; Peta
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Profile Pengembang
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Informasi pembuat portal WebGIS <strong>Patikraja Map</strong> beserta perancang peta
          spasial menggunakan QGIS.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Photo Card */}
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <div className="relative mx-auto h-52 w-52 overflow-hidden rounded-2xl border-4 border-teal-50 bg-slate-100 shadow-inner">
              <img
                src={imgSrc}
                alt={`Foto profil ${profileData.nama}`}
                onError={() => {
                  if (imgSrc !== profileData.fallbackPhotoPath) {
                    setImgSrc(profileData.fallbackPhotoPath)
                  }
                }}
                className="h-full w-full object-cover"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">{profileData.nama}</h2>
            <p className="mt-1 font-mono text-sm font-semibold text-teal-700">
              {profileData.nim}
            </p>
            <p className="mt-1 text-xs text-slate-500">{profileData.peran}</p>

            {/* Quick Local Photo Preview Button */}
            <div className="mt-5 border-t border-slate-100 pt-4">
              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800">
                <Upload className="h-3.5 w-3.5" />
                <span>Pratinjau Foto Profil</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {customPreviewName ? (
                <p className="mt-2 text-[11px] font-medium text-emerald-700">
                  Menampilkan pratinjau: {customPreviewName}
                </p>
              ) : (
                <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                  Untuk menyimpan foto permanen, letakkan foto di{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 text-slate-600">
                    public/images/profile.jpg
                  </code>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Academic Identity & Project Details */}
        <div className="space-y-6 lg:col-span-8">
          {/* Identity Grid */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <h3 className="text-base font-bold text-slate-900">Data Identitas Mahasiswa</h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Nama Lengkap
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{profileData.nama}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
                  <BadgeCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    NIM
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-slate-900">
                    {profileData.nim}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Kelas
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-slate-900">
                    {profileData.kelas}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Mata Kuliah
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">
                    {profileData.mataKuliah}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3 text-xs text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-teal-700" />
              <span>
                <strong>Wilayah Pemetaan:</strong> {profileData.lokasiStudi}
              </span>
            </div>
          </div>

          {/* Bio & Scope */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <h3 className="text-base font-bold text-slate-900">Ringkasan &amp; Fokus Proyek</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{profileData.bio}</p>

            <ul className="mt-4 space-y-2.5">
              {profileData.fokusProyek.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Layers className="h-3.5 w-3.5" />
                Perangkat &amp; Teknologi
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {profileData.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-teal-200 bg-teal-50/70 px-6 py-4">
            <p className="text-sm font-medium text-teal-900">
              Lihat pratinjau peta wilayah Kecamatan Patikraja &amp; Desa Sidabowa
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/peta-desa/sidabowa"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-teal-800 ring-1 ring-teal-200 transition-colors hover:bg-teal-100/60"
              >
                Peta Desa Sidabowa
              </Link>
              <Link
                to="/peta-kecamatan"
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
              >
                Peta Kecamatan
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
