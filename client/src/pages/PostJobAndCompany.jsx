import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export function CompanyProfile() {
  const [form, setForm] = useState({ name: '', website: '', location: '', description: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    API.get('/profiles/company')
      .then(({ data }) => {
        if (data) {
          setForm({
            name: data.name || '',
            website: data.website || '',
            location: data.location || '',
            description: data.description || '',
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put('/profiles/company', form);
      setMsg('Company profile saved! You can now post jobs.');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error saving company');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="comic-card washi-tape p-8 space-y-5">
        <h1 className="text-3xl font-bold">Company Profile</h1>
        {msg && <div className="p-3 bg-emerald-100 border-2 border-[#0f2544] rounded-xl font-bold">{msg}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-bold text-sm mb-1">Company Name *</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" placeholder="TechCorp Studios" />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">Website</label>
            <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" placeholder="https://techcorp.example.com" />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">Headquarters Location</label>
            <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" placeholder="Gurugram, India" />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">About Company</label>
            <textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" />
          </div>
          <button type="submit" className="comic-btn bg-[#fde047] font-display font-bold px-6 py-3 rounded-xl cursor-pointer">
            Save Company Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export function PostJob() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    skills: '',
    type: 'Internship',
    workMode: 'Hybrid',
    location: '',
    compensation: '',
    eligibility: 'Any Graduate / Pre-Final Year',
    deadline: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await API.post('/jobs', form);
      navigate('/recruiter/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Create your Company Profile first before posting!');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="comic-card washi-tape p-8 space-y-5">
        <h1 className="text-3xl font-bold">Post a Job or Internship</h1>
        {error && <div className="p-3 bg-red-100 border-2 border-[#0f2544] rounded-xl font-bold text-red-900">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-bold text-sm mb-1">Role Title *</label>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" placeholder="Frontend React Intern" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-sm mb-1">Opportunity Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]">
                <option value="Internship">Internship</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-sm mb-1">Work Mode</label>
              <select value={form.workMode} onChange={(e) => setForm({ ...form, workMode: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]">
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
                <option value="On-Site">On-Site</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-sm mb-1">Location *</label>
              <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" placeholder="Gurugram / Remote" />
            </div>
            <div>
              <label className="block font-bold text-sm mb-1">Stipend / Salary *</label>
              <input required value={form.compensation} onChange={(e) => setForm({ ...form, compensation: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" placeholder="₹18,000 / month" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-sm mb-1">Required Skills (comma-separated)</label>
              <input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" placeholder="React, Tailwind, Node.js" />
            </div>
            <div>
              <label className="block font-bold text-sm mb-1">Application Deadline *</label>
              <input type="date" required value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" />
            </div>
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">Description *</label>
            <textarea rows="4" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-3 rounded-xl border-2 border-[#0f2544]" placeholder="Responsibilities, perks, and project details..." />
          </div>
          <button type="submit" className="comic-btn bg-[#1d4ed8] text-white font-display font-bold px-6 py-3 rounded-xl text-lg cursor-pointer">
            Publish Opening
          </button>
        </form>
      </div>
    </div>
  );
}