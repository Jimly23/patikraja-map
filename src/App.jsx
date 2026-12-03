import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import BerandaPage from './pages/BerandaPage'
import TentangPage from './pages/TentangPage'
import PetaDesaPage from './pages/PetaDesaPage'
import PetaKecamatanPage from './pages/PetaKecamatanPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<BerandaPage />} />
          <Route path="/tentang" element={<TentangPage />} />
          <Route path="/peta-desa" element={<PetaDesaPage />} />
          <Route path="/peta-desa/:slug" element={<PetaDesaPage />} />
          <Route path="/peta-kecamatan" element={<PetaKecamatanPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
