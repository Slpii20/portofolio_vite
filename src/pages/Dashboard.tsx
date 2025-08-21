import { useState } from "react"; 
import { usePortfolio } from "../context/PortfolioContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const { projects, setProjects } = usePortfolio();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editId, setEditId] = useState<number | null>(null);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const handleSubmit = () => {
    if (!title || !description) return;
    
    if (editId !== null) {
      const updatedProjects = projects.map((p) =>
        p.id === editId
          ? {
              ...p,
              title,
              description,
              image: imageFile ? URL.createObjectURL(imageFile) : p.image,
            }
          : p
      );
      setProjects(updatedProjects);
      setEditId(null);
    } else {
      const newProject = {
        id: Date.now(),
        title,
        description,
        image: imageFile ? URL.createObjectURL(imageFile) : "",
      };
      setProjects([...projects, newProject]);
    }

    setTitle("");
    setDescription("");
    setImageFile(null);
  };

  const handleEdit = (id: number) => {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    setTitle(project.title);
    setDescription(project.description);
    setEditId(project.id);
  };

  const handleDelete = (id: number) => {
    setProjects(projects.filter((p) => p.id !== id)); 
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Dashboard Portfolio</h2>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="mb-6 space-y-3">
        <input
          type="text"
          placeholder="Judul"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <textarea
          placeholder="Deskripsi"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          className="w-full border rounded px-3 py-2"
        />
        <button
          onClick={handleSubmit}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          {editId !== null ? "Simpan Perubahan" : "Tambah Portfolio"}
        </button>
      </div>

      <ul className="space-y-4">
        {projects.map((project) => (
          <li
            key={project.id}
            className="border p-4 rounded flex justify-between items-start gap-3"
          >
            <div className="flex gap-4">
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-28 h-28 object-cover rounded"
                />
              )}
              <div>
                <h3 className="font-bold text-lg">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => handleEdit(project.id)}
                className="text-blue-500 hover:text-blue-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                className="text-red-500 hover:text-red-700"
              >
                Hapus
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
