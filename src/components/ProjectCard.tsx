import { Link } from 'react-router-dom';

type Props = {
  id: number;
  title: string;
  description: string;
  image:string;
};

export default function ProjectCard({ id, title, description, image }: Props) {
  return (
    <div className="border rounded-xl overflow-hidden shadow hover:shadow-xl transition">
      <img src={image} alt={title} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-1">{title}</h2>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
        
        <Link to={`/portfolio/${id}`}>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Lihat Detail →
          </button>
        </Link>
      </div>
    </div>
  );
}
