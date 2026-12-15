import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Upload,
  User,
} from 'lucide-react'
import { profileData } from '../data/profileData'
import { villagesData } from '../data/mapsData'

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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Signature Profile Banner */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* Emerald Topographic Cover */}
        <div className="relative h-36 bg-gradient-to-r from-[#064E3B] via-[#047857] to-[#0F766E] sm:h-44">
          <svg
            viewBox="0 0 800 200"
            className="h-full w-full opacity-20"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 150 C180 80, 340 190, 520 95 C640 35, 730 70, 800 30"
              stroke="#A7F3D0"
              strokeWidth="2"
            />
            <path
              d="M0 110 C200 40, 360 150, 540 55 C660 5, 740 40, 800 10"
              stroke="#6EE7B7"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Avatar & Primary Identity Row */}
        <div className="px-6 pb-7 sm:px-8">
          <div className="relative -mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-lg sm:h-32 sm:w-32">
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
              <div className="pb-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                  Pembuat Website &amp; Peta QGIS
                </span>
                <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {profileData.nama}
                </h1>
                <p className="mt-0.5 text-sm font-semibold text-slate-500 tabular-nums">
                  NIM {profileData.nim} • Kelas {profileData.kelas} • Mata Kuliah GIS
                </p>
              </div>
            </div>

            {/* Photo Preview Action */}
            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900">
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
                <span className="text-[11px] font-semibold text-emerald-700">
                  Aktif: {customPreviewName}
                </span>
              ) : (
                <span className="text-[11px] text-slate-400">
                  Foto permanen: <code>public/images/profile.jpg</code>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Bento Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Card 1: Academic Identity */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
          <h2 className="text-base font-extrabold text-slate-900">Identitas Mahasiswa</h2>

          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                <User className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Nama
                </p>
                <p className="text-sm font-bold text-slate-900">{profileData.nama}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-800">
                <BadgeCheck className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  NIM
                </p>
                <p className="text-sm font-bold text-slate-900 tabular-nums">{profileData.nim}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                <GraduationCap className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Kelas
                </p>
                <p className="text-sm font-bold text-slate-900">{profileData.kelas}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                <BookOpen className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Mata Kuliah
                </p>
                <p className="text-sm font-bold text-slate-900">{profileData.mataKuliah}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Bio & Focus */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Tentang &amp; Fokus GIS</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{profileData.bio}</p>

            <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
              {profileData.fokusProyek.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-emerald-50/70 p-3.5 text-xs text-emerald-900">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>{profileData.lokasiStudi}</span>
          </div>
        </div>

        {/* Card 3: Tools & Published Maps */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Perangkat &amp; Karya Peta</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {profileData.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Peta Terpasang (5 Peta)
              </p>
              <div className="mt-2.5 space-y-1.5">
                <Link
                  to="/peta-kecamatan"
                  className="flex items-center justify-between rounded-xl bg-emerald-900 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
                >
                  <span>Kecamatan Patikraja</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                {villagesData.map((v) => (
                  <Link
                    key={v.slug}
                    to={`/peta-desa/${v.slug}`}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-900"
                  >
                    <span>{v.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
