import { useState } from 'react';
import { updateProfile } from '../api/client.js';

function ProfileForm({ user, onUpdated }) {
  const [form, setForm] = useState({ title: user.title || '', bio: user.bio || '', avatar: user.avatar || '', socialLinks: user.socialLinks || {} });
  const [status, setStatus] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setStatus('');
    try {
      const { data } = await updateProfile(form);
      onUpdated(data.user);
      setStatus('Profile saved');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to save profile');
    }
  };

  const setSocial = (field, value) => setForm({ ...form, socialLinks: { ...form.socialLinks, [field]: value } });

  return (
    <form className="resource-form profile-form" onSubmit={submit}>
      <h2>Profile</h2>
      <input placeholder="Professional title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
      <textarea placeholder="Short bio" maxLength="500" value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} />
      <input type="url" placeholder="Avatar URL" value={form.avatar} onChange={(event) => setForm({ ...form, avatar: event.target.value })} />
      <input type="url" placeholder="GitHub URL" value={form.socialLinks.github || ''} onChange={(event) => setSocial('github', event.target.value)} />
      <input type="url" placeholder="LinkedIn URL" value={form.socialLinks.linkedin || ''} onChange={(event) => setSocial('linkedin', event.target.value)} />
      <input type="url" placeholder="Website URL" value={form.socialLinks.website || ''} onChange={(event) => setSocial('website', event.target.value)} />
      <button type="submit">Save profile</button>
      {status && <p className="form-note">{status}</p>}
    </form>
  );
}

export default ProfileForm;
