import { useEffect, useState } from 'react';
import { getPortfolio, sendContactMessage } from '../api/client.js';

function ContactForm({ username }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setStatus('');
    try {
      await sendContactMessage({ ...form, toUsername: username });
      setForm({ name: '', email: '', message: '' });
      setStatus('Message sent');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to send message');
    }
  };

  return (
    <form className="resource-form contact-form" onSubmit={submit}>
      <h2>Start a conversation</h2>
      <input required placeholder="Your name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
      <input required type="email" placeholder="Your email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
      <textarea required placeholder="Your message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
      <button type="submit">Send message</button>
      {status && <p className="form-note">{status}</p>}
    </form>
  );
}

function PublicPortfolio() {
  const username = decodeURIComponent(window.location.pathname.split('/').filter(Boolean)[1] || '');
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getPortfolio(username)
      .then(({ data }) => setPortfolio(data.data))
      .catch((requestError) => setError(requestError.response?.data?.message || 'Portfolio not found'));
  }, [username]);

  if (error) return <main className="portfolio-page"><p className="eyebrow">Portfolio</p><h1>{error}</h1></main>;
  if (!portfolio) return <main className="portfolio-page"><p>Loading portfolio...</p></main>;

  const { profile, projects, skills } = portfolio;
  return (
    <main className="portfolio-page">
      <header className="portfolio-hero">
        <p className="eyebrow">{profile.username}'s portfolio</p>
        <h1>{profile.title || profile.username}</h1>
        <p className="portfolio-bio">{profile.bio || 'A portfolio in progress.'}</p>
        <nav className="social-links" aria-label="Social links">
          {Object.entries(profile.socialLinks || {}).filter(([, value]) => value).map(([name, value]) => <a key={name} href={value} target="_blank" rel="noreferrer">{name}</a>)}
        </nav>
      </header>
      <section className="portfolio-section">
        <p className="eyebrow">Selected work</p>
        <div className="portfolio-projects">
          {projects.length ? projects.map((project) => (
            <article className="project-card" key={project._id}>
              {project.imageUrl && <img src={project.imageUrl} alt="" />}
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <small>{project.techStack.join(' / ')}</small>
              <div className="project-links">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live site</a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">Source</a>}</div>
            </article>
          )) : <p>No projects yet.</p>}
        </div>
      </section>
      <section className="portfolio-lower">
        <div><p className="eyebrow">Skills</p><div className="skill-list">{skills.length ? skills.map((skill) => <span key={skill._id}>{skill.name}</span>) : <p>No skills yet.</p>}</div></div>
        <ContactForm username={profile.username} />
      </section>
    </main>
  );
}

export default PublicPortfolio;
