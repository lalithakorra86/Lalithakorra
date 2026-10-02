import { useState } from 'react';
import { createSkill } from '../api/client.js';

function SkillForm({ onCreated }) {
  const [form, setForm] = useState({ name: '', category: '', level: '' });
  const [message, setMessage] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    try {
      const { data } = await createSkill(form);
      setForm({ name: '', category: '', level: '' });
      setMessage('Skill added');
      onCreated?.(data.data);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to add skill');
    }
  };

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  return (
    <form className="resource-form" onSubmit={submit}>
      <h3>Add skill</h3>
      <input name="name" placeholder="Skill name" required value={form.name} onChange={update} />
      <input name="category" placeholder="Category" value={form.category} onChange={update} />
      <input name="level" placeholder="Level" value={form.level} onChange={update} />
      <button type="submit">Add skill</button>
      {message && <p className="form-note">{message}</p>}
    </form>
  );
}

export default SkillForm;
