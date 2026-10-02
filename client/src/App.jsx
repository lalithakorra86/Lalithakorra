import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import PublicPortfolio from './pages/PublicPortfolio.jsx';
import { useAuth } from './context/AuthContext.jsx';

function App() {
  const { user, isLoading, logout, setUser } = useAuth();

  if (window.location.pathname.startsWith('/portfolio/')) {
    return <PublicPortfolio />;
  }

  if (isLoading) return <main className="shell"><p>Restoring your session...</p></main>;

  if (user) {
    return <Dashboard user={user} logout={logout} onUserUpdated={setUser} />;
  }

  return (
    <main className="site-home">
      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand" href="#home"><span className="brand-mark">L</span> Lalitha's Workspace</a>
        <div className="nav-links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a className="nav-cta" href="#contact">Let's connect <span>↗</span></a></div>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-copy"><p className="eyebrow"><span className="live-dot" /> Available for opportunities</p><h1>Curious mind.<br /><em>Creative builder.</em></h1><p className="hero-lede">I’m Lalitha, a student and web developer exploring the bright space where thoughtful design meets intelligent technology.</p><div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <span>↓</span></a><a className="text-link" href="#about">More about me <span>→</span></a></div></div>
        <div className="hero-visual" aria-label="Colorful web design inspiration"><img className="inspiration-image" src="https://hookagency.com/wp-content/uploads/2024/08/color-ideas-web-design-fresh-innovative-969x1024.jpg" alt="Fresh colorful web design inspiration" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-card"><span className="card-kicker">01 / 05</span><div className="hero-spark">✦</div><p>Turning ideas<br /><strong>into impact.</strong></p></div><span className="floating-label label-top">HTML / CSS / JS</span><span className="floating-label label-bottom">AI enthusiast <span>●</span></span></div>
        <div className="scroll-cue"><span /> Scroll to explore</div>
      </section>

      <section id="about" className="about-section content-section"><div className="section-label"><span>01</span><span>About me</span></div><div className="about-content"><h2>Building a future<br /><span>one project at a time.</span></h2><div className="about-text"><p className="large-copy">Hi, I’m Lalitha. I enjoy making the web feel more human, useful, and full of possibility.</p><p>I’m a passionate student interested in Web Development, JavaScript, Artificial Intelligence, and modern technology. I love creating creative, responsive, and user-friendly websites while continuously improving my coding, communication, and problem-solving skills through practical projects.</p><a className="text-link" href="#contact">Let's make something useful <span>↗</span></a></div></div></section>

      <section id="skills" className="skills-section content-section"><div className="section-label"><span>02</span><span>Toolkit</span></div><div className="skills-content"><h2>Things I’m<br /><span>learning & loving.</span></h2><div className="skill-cloud">{['HTML5', 'CSS3', 'JavaScript', 'Web Development', 'Responsive Design', 'Artificial Intelligence', 'UI Design', 'Problem Solving', 'Communication', 'VS Code'].map((skill, index) => <span className={`skill-pill skill-pill-${index % 4}`} key={skill}>{skill}</span>)}</div></div></section>

      <section id="projects" className="projects-section content-section"><div className="section-heading"><div className="section-label"><span>03</span><span>Selected work</span></div><h2>A few things I’ve<br /><span>made along the way.</span></h2></div><div className="project-grid">{[['01', 'Smart Farming', 'A colorful responsive experience for modern agricultural technology and smarter farming solutions.', 'HTML5  /  CSS3', 'project-green', 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=85', 'Green crops growing in a sunlit field'], ['02', 'WildLife Explorer', 'Discover animals, habitats, fascinating facts, and the importance of conservation.', 'HTML5  /  CSS3', 'project-blue', 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85', 'Wild elephant standing in a natural habitat'], ['03', 'NexaAI', 'An intelligent AI tools concept with an assistant interface and image-generation exploration.', 'HTML5  /  CSS3', 'project-coral', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85', 'Abstract artificial intelligence interface'], ['04', 'Araku Valley Jewellery', 'A refined digital home for gold and silver jewellery, offers, and local discovery.', 'HTML5  /  CSS3', 'project-lilac', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85', 'Gold jewellery arranged on a neutral surface'], ['05', 'AI Healthcare', 'A healthcare concept bringing hospital information together with thoughtful AI features.', 'HTML5  /  CSS3', 'project-sun', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85', 'Doctor using digital healthcare technology']].map(([number, title, description, tech, color, image, imageAlt]) => <article className={`project-tile ${color}`} key={title}><div className="project-art"><img src={image} alt={imageAlt} loading="lazy" /><span>{number}</span><i>✦</i></div><div className="project-info"><div><p className="project-tech">{tech}</p><h3>{title}</h3></div><span className="project-arrow">↗</span></div><p>{description}</p></article>)}</div></section>

      <section className="goal-section content-section"><div className="section-label"><span>04</span><span>Career goal</span></div><div className="goal-content"><p className="quote-mark">“</p><blockquote>My goal is to become a skilled technology professional and web developer who creates useful projects that solve real-world problems.</blockquote><p className="tagline">Create. Learn. Build. Grow. <span>🚀</span></p></div></section>

      <section id="contact" className="contact-section content-section"><div className="contact-copy"><div className="section-label"><span>05</span><span>Contact</span></div><h2>Have an idea?<br /><em>Let’s talk.</em></h2><p>I’m always open to learning, collaborating, and meeting people who are building something meaningful.</p><a className="email-link" href="mailto:hello@lalithasworkspace.dev">hello@lalithasworkspace.dev <span>↗</span></a></div><div className="contact-builder"><p className="eyebrow">Portfolio Builder</p><h3>Build a space that feels like yours.</h3><p>Ready to share your own work? Create an account and start shaping your story.</p><div className="auth-links"><Register /><Login /></div></div></section>

      <footer className="site-footer"><span>© 2026 Lalitha's Workspace</span><span>Made with curiosity & care <b>✦</b></span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}

export default App;
