import {
  FaBrain,
  FaRobot,
  FaMagic,
  FaProjectDiagram,
  FaVectorSquare,
  FaSearch,
  FaStar,
  FaLink,
  FaMicrochip,
  FaLanguage,
  FaEye,
  FaChartBar,
  FaMobileAlt,
  FaTree,
  FaFilter,
  FaCode,
} from "react-icons/fa";

const skillGroups = [
  {
    title: "Generative AI",
    skills: [
      { name: "Python", level: "Focus", logo: "python/python-original.svg" },
      { name: "LLM Applications", level: "Focus", logo: null },
      { name: "RAG", level: "Focus", logo: null },
      { name: "Prompt Engineering", level: "Focus", logo: null },
      { name: "Embeddings", level: "Focus", logo: null },
      { name: "Semantic Search", level: "Focus", logo: null },
      { name: "OpenAI", level: "Focus", logo: null },
      { name: "Gemini", level: "Focus", logo: null },
      { name: "LangChain", level: "Focus", logo: null },
      { name: "Hugging Face", level: "Focus", logo: null },
      { name: "NLP", level: "Focus", logo: null },
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      { name: "Computer Vision", level: "Focus", logo: null },
      { name: "LightGBM", level: "Intermediate", logo: null },
      { name: "MobileNetV2", level: "Intermediate", logo: null },
      { name: "Random Forest", level: "Intermediate", logo: null },
      { name: "TF-IDF", level: "Intermediate", logo: null },
      { name: "Cosine Similarity", level: "Intermediate", logo: null },
      { name: "Pandas", level: "Intermediate", logo: "pandas/pandas-original.svg" },
      { name: "TensorFlow", level: "Intermediate", logo: "tensorflow/tensorflow-original.svg" },
    ],
  },
  {
    title: "Development & Cloud",
    skills: [
      { name: "FastAPI", level: "Focus", logo: "fastapi/fastapi-original.svg" },
      { name: "React", level: "Advanced", logo: "react/react-original.svg" },
      { name: "JavaScript", level: "Advanced", logo: "javascript/javascript-original.svg" },
      { name: "TypeScript", level: "Intermediate", logo: "typescript/typescript-original.svg" },
      { name: "Node.js", level: "Advanced", logo: "nodejs/nodejs-original.svg" },
      { name: "Express.js", level: "Intermediate", logo: "express/express-original.svg" },
      { name: "PostgreSQL", level: "Intermediate", logo: "postgresql/postgresql-original.svg" },
      { name: "Supabase", level: "Intermediate", logo: "supabase/supabase-original.svg" },
      { name: "Docker", level: "Intermediate", logo: "docker/docker-original.svg" },
      { name: "AWS", level: "Intermediate", logo: "amazonwebservices/amazonwebservices-plain-wordmark.svg" },
      { name: "Vercel", level: "Intermediate", logo: "vercel/vercel-original.svg" },
      { name: "Git & GitHub", level: "Advanced", logo: "git/git-original.svg" },
    ],
  },
];

const skillIcons = {
  "LLM Applications": FaRobot,
  RAG: FaProjectDiagram,
  "Prompt Engineering": FaMagic,
  Embeddings: FaVectorSquare,
  "Semantic Search": FaSearch,
  OpenAI: FaBrain,
  Gemini: FaStar,
  LangChain: FaLink,
  "Hugging Face": FaMicrochip,
  NLP: FaLanguage,
  "Computer Vision": FaEye,
  LightGBM: FaChartBar,
  MobileNetV2: FaMobileAlt,
  "Random Forest": FaTree,
  "TF-IDF": FaFilter,
  "Cosine Similarity": FaProjectDiagram,
};

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-title">
          <h2>AI Engineering Skills</h2>
          <p>AI techniques, development tools, and cloud platforms used across my projects.</p>
        </div>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skills-grid">
                {group.skills.map((skill) => (
                  <div className="skill-card" key={skill.name}>
                    <span className="skill-logo-wrap">
                      {skill.logo ? (
                        <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.logo}`} alt="" loading="lazy" />
                      ) : (
                        <span className="skill-logo-fallback" aria-hidden="true">
                          {(() => {
                            const SkillIcon = skillIcons[skill.name] || FaCode;
                            return <SkillIcon />;
                          })()}
                        </span>
                      )}
                    </span>
                    <span className="skill-name">{skill.name}</span>
                    <span className={`skill-level ${skill.level.toLowerCase()}`}>{skill.level}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
