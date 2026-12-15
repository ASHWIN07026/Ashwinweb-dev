const skillGroups = [
  {
    title: "Generative AI",
    skills: ["Python", "LLM Applications", "Retrieval-Augmented Generation", "Prompt Engineering", "Embeddings", "Semantic Search", "OpenAI API", "Gemini", "LangChain", "Hugging Face", "NLP"],
  },
  {
    title: "Machine Learning",
    skills: ["Machine Learning", "Computer Vision", "LightGBM", "MobileNetV2", "Random Forest", "TF-IDF", "Cosine Similarity", "Pandas", "TensorFlow"],
  },
  {
    title: "Application Engineering",
    skills: ["FastAPI", "React", "JavaScript", "TypeScript", "Node.js", "Express.js", "REST APIs", "PostgreSQL", "Supabase", "Git & GitHub", "Docker", "AWS", "Vercel", "Render"],
  },
];

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-title">
          <h2>AI Engineering Skills</h2>
          <p>Tools and techniques used across my AI, machine learning, and full-stack projects.</p>
        </div>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="skill-tags">
                {group.skills.map((skill) => (
                  <li className="skill-tag" key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
