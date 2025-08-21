import { useParams, Link } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext'

export default function Detail() {
  const { id } = useParams()
  const { projects } = usePortfolio()
  const project = projects.find(p => p.id === Number(id))

  if (!project) return <div className="p-6">Project tidak ditemukan.</div>

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img
        src={project.image}
        alt={project.title}
        className="rounded-lg shadow mb-6 w-full h-64 object-cover"
      />
      <h1 className="text-3xl font-bold mb-3">{project.title}</h1>
      <p className="text-gray-700 text-lg mb-5">{project.description}</p>
      <Link to="/portfolio" className="text-blue-600 hover:underline">← Kembali ke daftar</Link>
    </div>
  )
}
