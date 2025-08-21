import { usePortfolio } from "../context/PortfolioContext";

export default function Home() {
  const { projects } = usePortfolio(); // ambil data portofolio dari context

  return (
    <div>
      {/* Hero Section */}
      <div className="flex items-center justify-center h-[80vh] text-center bg-gradient-to-br from-yellow-50 to-pink-100">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Selamat Datang di Portofolio Selvy!
          </h1>
          <p className="text-lg text-gray-700">
            Frontend developer yang suka desain UI & coding manis ✨
          </p>
        </div>
      </div>

      {/* About Section */}
      <div className="py-16 px-6 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">About Me</h2>
        <p className="max-w-2xl mx-auto text-gray-600 text-lg">
          Halo! Saya Selvy, seorang frontend developer yang bersemangat dalam
          membangun antarmuka modern dan responsif. Saya suka menggabungkan
          kreativitas desain dengan logika coding untuk menciptakan pengalaman
          web yang menyenangkan ✨
        </p>
      </div>

      {/* Portfolio Section */}
      <div className="py-16 px-6 bg-pink-50 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Portofolio</h2>

        {projects.length === 0 ? (
          <p className="text-gray-600">Belum ada project ditambahkan.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="rounded mb-4 w-full h-48 object-cover"
                  />
                )}
                <h3 className="font-semibold text-lg">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
