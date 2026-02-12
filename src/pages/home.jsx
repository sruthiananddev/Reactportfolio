function Home() {
  return (
    <section className="h-screen flex items-center justify-center text-center px-4">
      <div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I'm <span className="text-cyan-400">Sruthi</span>
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Senior Mobile Developer | Android | Kotlin | Flutter | Compose
        </p>
        <a
          href="#projects"
          className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600 transition"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}

export default Home;
