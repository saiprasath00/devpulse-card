import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BadgeCheck,
  Clipboard,
  Code2,
  Github,
  Globe2,
  HeartPulse,
  Layers3,
  Link,
  MessageSquareText,
  Rocket,
  Sparkles,
  Star,
  WandSparkles,
} from 'lucide-react';
import './styles.css';

const starterProjects = [
  { name: 'RepoSpark', description: 'GitHub repo polish planner', stars: 12 },
  { name: 'DevPulse Card', description: 'Profile README card maker', stars: 7 },
  { name: 'LaunchNotes', description: 'Tiny release copy assistant', stars: 5 },
];

const starterSkills = ['React', 'Vite', 'UI Design', 'Open Source', 'Automation'];

function App() {
  const [profile, setProfile] = useState({
    name: 'Sai Prasath',
    username: 'saiprasath00',
    focus: 'Building useful developer tools',
    pitch: 'I turn small ideas into polished tools that developers can try, fork, and share.',
  });
  const [skills, setSkills] = useState(starterSkills);
  const [projects, setProjects] = useState(starterProjects);
  const [newSkill, setNewSkill] = useState('');

  const pulseScore = useMemo(() => {
    const skillScore = Math.min(25, skills.length * 4);
    const projectScore = Math.min(30, projects.length * 9);
    const copyScore = profile.pitch.length > 70 ? 30 : 20;
    return Math.min(98, 24 + skillScore + projectScore + copyScore);
  }, [profile.pitch, projects.length, skills.length]);

  const readmeSnippet = `![${profile.name} DevPulse Card](https://github.com/${profile.username}/devpulse-card)\n\n**${profile.focus}**\n\n${profile.pitch}`;
  const socialPost = `I made my developer profile easier to understand with DevPulse Card.\n\nFocus: ${profile.focus}\nSkills: ${skills.slice(0, 4).join(', ')}\n\nTry it: https://github.com/${profile.username}/devpulse-card`;

  function updateProfile(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));
  }

  function addSkill() {
    const clean = newSkill.trim();
    if (!clean || skills.includes(clean)) return;
    setSkills((current) => [...current, clean]);
    setNewSkill('');
  }

  function rotateProjectStars() {
    setProjects((current) =>
      current.map((project, index) => ({ ...project, stars: project.stars + index + 2 })),
    );
  }

  return (
    <main className="shell">
      <header className="app-header">
        <div className="brand">
          <span><HeartPulse size={21} /></span>
          <strong>DevPulse Card</strong>
        </div>
        <nav aria-label="Primary">
          <a href="#editor">Editor</a>
          <a href="#preview">Preview</a>
          <a href="#share">Share</a>
        </nav>
        <button className="header-action" type="button" onClick={rotateProjectStars}>
          <Sparkles size={17} />
          Refresh pulse
        </button>
      </header>

      <section className="hero">
        <div>
          <h1>Create a developer profile card people actually click.</h1>
          <p>
            Turn your GitHub identity into a polished README-ready card with skills,
            projects, social copy, and a clear reason to follow your work.
          </p>
        </div>
        <div className="score-chip">
          <Star size={17} />
          Profile pull {pulseScore}/100
        </div>
      </section>

      <section className="workbench">
        <aside className="editor-panel" id="editor">
          <div className="panel-heading">
            <Code2 size={19} />
            <h2>Profile editor</h2>
          </div>
          <label>
            Display name
            <input value={profile.name} onChange={(event) => updateProfile('name', event.target.value)} />
          </label>
          <label>
            GitHub username
            <input value={profile.username} onChange={(event) => updateProfile('username', event.target.value)} />
          </label>
          <label>
            Current focus
            <input value={profile.focus} onChange={(event) => updateProfile('focus', event.target.value)} />
          </label>
          <label>
            Profile pitch
            <textarea value={profile.pitch} rows="4" onChange={(event) => updateProfile('pitch', event.target.value)} />
          </label>

          <div className="skill-composer">
            <input
              aria-label="Add skill"
              placeholder="Add a skill"
              value={newSkill}
              onChange={(event) => setNewSkill(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') addSkill();
              }}
            />
            <button type="button" onClick={addSkill}>Add</button>
          </div>
          <div className="skill-cloud">
            {skills.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => setSkills((current) => current.filter((item) => item !== skill))}
              >
                {skill}
              </button>
            ))}
          </div>
        </aside>

        <section className="preview-stage" id="preview">
          <article className="profile-card">
            <div className="card-top">
              <div className="avatar">{profile.name.slice(0, 2).toUpperCase()}</div>
              <div>
                <h2>{profile.name}</h2>
                <p><Github size={15} /> @{profile.username}</p>
              </div>
              <span className="live-dot">Live</span>
            </div>

            <h3>{profile.focus}</h3>
            <p className="pitch">{profile.pitch}</p>

            <div className="pulse-row" aria-label="Contribution pulse">
              {Array.from({ length: 28 }).map((_, index) => (
                <span
                  key={index}
                  className={index % 5 === 0 || index > 20 ? 'hot' : index % 3 === 0 ? 'warm' : ''}
                />
              ))}
            </div>

            <div className="card-skills">
              {skills.slice(0, 7).map((skill) => <span key={skill}>{skill}</span>)}
            </div>

            <div className="project-list">
              {projects.map((project) => (
                <div className="project-row" key={project.name}>
                  <Layers3 size={17} />
                  <div>
                    <strong>{project.name}</strong>
                    <small>{project.description}</small>
                  </div>
                  <span><Star size={14} /> {project.stars}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <aside className="share-panel" id="share">
          <div className="panel-heading">
            <WandSparkles size={19} />
            <h2>Share kit</h2>
          </div>
          <ShareBlock icon={<Clipboard size={17} />} title="README snippet" text={readmeSnippet} />
          <ShareBlock icon={<MessageSquareText size={17} />} title="Social post" text={socialPost} />

          <section className="tips">
            <div>
              <BadgeCheck size={18} />
              <strong>View magnet tips</strong>
            </div>
            <ul>
              <li>Pin this repo on your GitHub profile.</li>
              <li>Add the preview image above the README fold.</li>
              <li>Use the share copy after each update.</li>
            </ul>
          </section>
        </aside>
      </section>
    </main>
  );
}

function ShareBlock({ icon, title, text }) {
  const [copied, setCopied] = useState(false);

  async function copyText() {
    await navigator.clipboard?.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <section className="share-block">
      <div className="share-title">
        {icon}
        <strong>{title}</strong>
      </div>
      <pre>{text}</pre>
      <button type="button" onClick={copyText}>
        <Link size={16} />
        {copied ? 'Copied' : 'Copy'}
      </button>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
