function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-title">
          <h2>About Me</h2>
          <p>Gen AI engineering, retrieval systems, and practical software</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Hello! I'm Ashwin S</h3>
            <p>
              I'm a B.Tech Artificial Intelligence and Data Science student graduating in 2027, focused on building useful Generative AI applications. I work with Python, FastAPI, LLM APIs, prompt engineering, embeddings, semantic search, and RAG patterns.
            </p>
            <p>
              I connect AI features to complete products: document question-answering, resume screening, applied machine learning, and responsive interfaces backed by APIs and databases.
            </p>
            <p>
              Gen AI Engineer · LLM Applications · RAG
            </p>

            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-number">10+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">5+</div>
                <div className="stat-label">Certifications</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">2+</div>
                <div className="stat-label">Years Learning</div>
              </div>
            </div>
          </div>

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=500&fit=crop"
              alt="Ashwin S working on AI projects"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;