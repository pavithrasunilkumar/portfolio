import React, { useState } from 'react';

// Sourced directly from Pavithra's GitHub profile README tech-stack table.
const CATEGORIES = [
  {
    num: '01',
    name: 'AI / ML',
    skills: [
      'Python', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision',
      'PyTorch', 'LangChain', 'Hugging Face', 'YOLOv8', 'Generative AI', 'RAG', 'Agentic AI',
    ],
  },
  {
    num: '02',
    name: 'Web / Backend',
    skills: ['React', 'Node.js', 'FastAPI', 'MongoDB', 'SQL', 'REST API'],
  },
  {
    num: '03',
    name: 'Data Science / Analytics',
    skills: [
      'Pandas', 'NumPy', 'Scikit-learn', 'Power BI', 'Tableau', 'Excel',
      'EDA', 'Data Visualization', 'Statistics', 'Feature Engineering', 'XGBoost', 'Matplotlib', 'Plotly',
    ],
  },
  {
    num: '04',
    name: 'Infrastructure',
    skills: ['AWS', 'Docker', 'Git', 'GitHub Actions', 'Linux', 'CI/CD'],
  },
  {
    num: '05',
    name: 'Core CS',
    skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

export default function Skills() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section" id="skills">
      <div className="section-inner">
        <div className="skills-layout">
          <div className="skills-intro">
            <p className="eyebrow mono">MY ARSENAL</p>
            <h2 className="section-title">
              Tools I reach
              <br />
              <em>for daily.</em>
            </h2>
            <p className="section-lede">
              A toolkit built for moving between a Jupyter notebook, a production API, and a React frontend in the
              same afternoon, straight from the tech stack I actually ship with.
            </p>
          </div>

          <div className="skills-accordion">
            {CATEGORIES.map((cat, i) => {
              const isOpen = openIndex === i;
              return (
                <div className={`skill-cat ${isOpen ? 'open' : ''}`} key={cat.name}>
                  <button className="skill-cat-head" onClick={() => setOpenIndex(isOpen ? -1 : i)}>
                    <div className="skill-cat-head-left">
                      <span className="skill-cat-num">{cat.num}</span>
                      <h3>{cat.name}</h3>
                    </div>
                    <svg className="skill-cat-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  <div className="skill-cat-body">
                    <div className="skill-chip-grid">
                      {cat.skills.map((name) => (
                        <span className="skill-chip-box" key={name}>
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
