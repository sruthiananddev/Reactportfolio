function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-700 px-4">
      <h2 className="text-3xl font-bold text-center mb-10 text-cyan-400">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-gray-800 p-6 rounded-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">Senfin Express</h3>
          <p className="text-gray-400">
            Fintech mobile app built with Flutter & BLoC architecture.
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">Compose Task App</h3>
          <p className="text-gray-400">
            Task manager using Jetpack Compose, Hilt, Room.
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">KMP Shared App</h3>
          <p className="text-gray-400">
            Cross-platform app targeting Android & iOS.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
