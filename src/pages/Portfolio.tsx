import { Link } from "react-router-dom";
import { usePortfolio } from "../context/PortfolioContext";

export default function Portfolio() {
  const { projects } = usePortfolio();

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      {projects.map((project) => (
        <div key={project.id} className="border rounded shadow p-4">
          <img src={project.image} alt={project.title} className="w-full h-40 object-cover rounded mb-2" />
          <h3 className="font-bold text-xl">{project.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
          <Link
            to={`/portfolio/${project.id}`}
            className="inline-block mt-2 text-blue-600 hover:underline text-sm"
          >
            Lihat Detail
          </Link>
        </div>
      ))}
    </div>
  );
}
