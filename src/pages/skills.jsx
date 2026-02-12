function Skills() {
  const skills = [
    "Kotlin",
    "Jetpack Compose",
    "Flutter",
    "Kotlin Multiplatform",
    "MVVM",
    "Hilt / Koin",
    "Room",
    "Firebase"
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <h2 className="text-3xl font-bold text-center mb-10 text-cyan-400">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-gray-800 px-4 py-2 rounded-full text-sm hover:bg-cyan-500 transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
