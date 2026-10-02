import { useState } from 'react';
import { createProject } from '../api/client.js';

const initialProject = { title: '', description: '', techStack: '', githubUrl: '', liveUrl: '', imageUrl: '', featured: false };

function ProjectForm({ onCreated }) {
  const [form, setForm] = useState(initialProject);
  const [message, setMessage] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const { data } = await createProject({ ...form, techStack: form.techStack.split(',').map((item) => item.trim()).filter(Boolean) });
      setForm(initialProject);
      setMessage('Project added');
      onCreated?.(data.data);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to add project');
    }
  };

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value });

  return (
    <form className="resource-form" onSubmit={submit}>
      <h3>Add project</h3>
      <input name="title" placeholder="Project title" required value={form.title} onChange={update} />
      <textarea name="description" placeholder="What did you build?" required value={form.description} onChange={update} />
      <input name="techStack" placeholder="React, Node.js, MongoDB" value={form.techStack} onChange={update} />
      <input name="githubUrl" type="url" placeholder="GitHub URL" value={form.githubUrl} onChange={update} />
      <input name="liveUrl" type="url" placeholder="Live URL" value={form.liveUrl} onChange={update} />
      <input name="imageUrl" type="url" placeholder="Image URL" value={form.imageUrl} onChange={update} />
      <label className="checkbox"><input name="featured" type="checkbox" checked={form.featured} onChange={update} /> Featured project</label>
      <button type="submit">Add project</button>
      {message && <p className="form-note">{message}</p>}
    </form>
  );
}

export default ProjectForm;
