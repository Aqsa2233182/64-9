export default function Home() {
  return (
    <section className="relative">

      {/* Floating Cosmic Particles */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${1 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <div className="relative">
        <img
          src="malik.jpg"
          alt="Cosmic Hero"
          className="w-normal h-50 object-cover brightness-70"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-2xl">Welcome to Cosmic AI Hub</h1>
          <p className="text-xl mb-6 drop-shadow-md">
            Explore cosmic AI, cyber tech, and interactive futuristic innovations.
          </p>
          <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500 animate-pulse">
            Explore the Galaxy
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-white mb-10">Our Cosmic Focus</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl border border-cyan-400 transition duration-500 hover:scale-105 transform rotate-3">
            <h3 className="text-2xl font-semibold mb-2 text-pink-400">Artificial Intelligence</h3>
            <p className="text-gray-300">Innovative AI models and cosmic solutions shaping the future.</p>
          </div>
          <div className="p-6 bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl border border-purple-400 transition duration-500 hover:scale-105 transform -rotate-3">
            <h3 className="text-2xl font-semibold mb-2 text-yellow-400">Cyber Technology</h3>
            <p className="text-gray-300">Next-gen cybersecurity and interactive galactic networks.</p>
          </div>
          <div className="p-6 bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl border border-pink-400 transition duration-500 hover:scale-105 transform rotate-6">
            <h3 className="text-2xl font-semibold mb-2 text-cyan-400">Futuristic Innovations</h3>
            <p className="text-gray-300">Interactive projects and cosmic AI experiences.</p>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div id="projects" className="bg-gradient-to-r from-gray-900 via-gray-800 to-black py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-10">Interactive Cosmic Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["AI Robotics", "Cyber Networks", "Futuristic Demos"].map((title, i) => (
              <div key={i} className="p-4 bg-gray-700 rounded-xl shadow-xl hover:shadow-2xl transition duration-500 transform hover:rotate-6 hover:scale-105 animate-pulse">
                <img
                  src={`https://source.unsplash.com/300x200/?technology,ai,${i}`}
                  alt={title}
                  className="rounded mb-2 w-full"
                />
                <h4 className="font-semibold text-lg text-pink-400">{title}</h4>
                <p className="text-gray-300">Interactive AI & cyber projects in a cosmic theme.</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-white mb-6">Connect with Us</h2>
        <p className="text-gray-300 mb-6">
          Reach out for cosmic AI & cyber collaborations or futuristic tech projects!
        </p>
        <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500 animate-pulse">
          Contact the Galaxy
        </button>
      </div>
    </section>
  );
}
