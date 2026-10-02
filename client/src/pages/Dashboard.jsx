import { useEffect, useState } from 'react';
import { getPortfolio } from '../api/client.js';
import ProjectForm from '../components/ProjectForm.jsx';
import SkillForm from '../components/SkillForm.jsx';
import ProfileForm from '../components/ProfileForm.jsx';

function Dashboard({ user, logout, onUserUpdated }) {
  const [portfolio, setPortfolio] = useState({ projects: [], skills: [] });
  const [loadError, setLoadError] = useState('');

  const refreshPortfolio = () => getPortfolio(user.username)
    .then(({ data }) => {
      setPortfolio(data.data);
      setLoadError('');
    })
    .catch((error) => setLoadError(error.response?.data?.message || 'Unable to load your portfolio'));

  useEffect(() => {
    refreshPortfolio();
  }, [user.username]);

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Portfolio Builder / Dashboard</p>
          <h1>{user.username}'s workspace</h1>
        </div>
        <button type="button" onClick={logout}>Log out</button>
      </header>
      <p className="lede">Add the work and skills you want visitors to discover.</p>
      <section className="profile-section">
        <ProfileForm user={user} onUpdated={onUserUpdated} />
        <div className="public-link">
          <p className="eyebrow">Public page</p>
          <h2>Share your work</h2>
          <a href={`/portfolio/${encodeURIComponent(user.username)}`} target="_blank" rel="noreferrer">View portfolio</a>
        </div>
      </section>
      <section className="resource-grid">
        <ProjectForm onCreated={refreshPortfolio} />
        <SkillForm onCreated={refreshPortfolio} />
      </section>
      {loadError && <p className="form-note">{loadError}</p>}
      <section className="dashboard-resources">
        <div>
          <p className="eyebrow">Projects</p>
          {portfolio.projects.length ? portfolio.projects.map((project) => <article className="dashboard-resource" key={project._id}><strong>{project.title}</strong><span>{project.description}</span></article>) : <p>No projects yet.</p>}
        </div>
        <div>
          <p className="eyebrow">Skills</p>
          {portfolio.skills.length ? portfolio.skills.map((skill) => <article className="dashboard-resource" key={skill._id}><strong>{skill.name}</strong><span>{[skill.category, skill.level].filter(Boolean).join(' / ')}</span></article>) : <p>No skills yet.</p>}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
