import { useEffect, useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import API from '../services/api';

export default function CandidateProfile() {
  const [profile, setProfile] = useState({ headline: '', skills: '', education: '', experience: '', resumeUrl: '' });
  const [resumeFile, setResumeFile] = useState(null);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    API.get('/profiles/candidate')
      .then(({ data }) => {
        if (data) {
          setProfile({
            headline: data.headline || '',
            skills: (data.skills || []).join(', '),
            education: data.education || '',
            experience: data.experience || '',
            resumeUrl: data.resumeUrl || '',
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', text: '' });
    try {
      const formData = new FormData();
      formData.append('headline', profile.headline);
      formData.append('skills', profile.skills);
      formData.append('education', profile.education);
      formData.append('experience', profile.experience);
      if (resumeFile) formData.append('resume', resumeFile);

      const { data } = await API.put('/profiles/candidate', formData);
      setProfile((p) => ({ ...p, resumeUrl: data.resumeUrl || p.resumeUrl }));
      setStatus({ type: 'success', text: 'Profile & PDF resume saved successfully!' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || err.message || 'Error saving profile',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="comic-card washi-tape p-6 md:p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Candidate Profile & Resume</h1>
          <p className="font-sketch text-xl text-blue-800">Upload your PDF resume once and apply to any job in 1 click</p>
        </div>

        {status.text && (
          <div
            className={`p-3.5 rounded-xl border-2 border-[#0f2544] font-semibold flex items-center gap-2 ${
              status.type === 'success' ? 'bg-emerald-100 text-emerald-950' : 'bg-red-100 text-red-950'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block font-bold text-sm mb-1">Headline</label>
            <input
              type="text"
              placeholder="e.g., BCA Student · Full-Stack & Cybersecurity Enthusiast"
              value={profile.headline}
              onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
            />
          </div>

          <div>
            <label className="block font-bold text-sm mb-1">Skills (Comma-separated)</label>
            <input
              type="text"
              placeholder="React, Node.js, MongoDB, Express, Tailwind CSS"
              value={profile.skills}
              onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
            />
          </div>

          <div>
            <label className="block font-bold text-sm mb-1">Education</label>
            <input
              type="text"
              placeholder="BCA (2025–2028)"
              value={profile.education}
              onChange={(e) => setProfile({ ...profile, education: e.target.value })}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
            />
          </div>

          <div>
            <label className="block font-bold text-sm mb-1">Projects / Experience Summary</label>
            <textarea
              rows="3"
              placeholder="Briefly describe your internships, hackathons, or projects..."
              value={profile.experience}
              onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
            />
          </div>

          <div className="bg-sky-50 p-4 rounded-2xl border-2 border-dashed border-[#0f2544] space-y-2">
            <label className=" font-display font-bold text-lg flex items-center gap-2">
              <Upload className="w-5 h-5 text-blue-700" /> Upload Resume (PDF Only, Max 5MB)
            </label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setResumeFile(e.target.files[0])}
              className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-2 file:border-[#0f2544] file:font-bold file:bg-[#fde047] cursor-pointer"
            />
            {profile.resumeUrl && (
              <a
                href={`http://localhost:5000${profile.resumeUrl}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 underline pt-1"
              >
                <FileText className="w-4 h-4" /> View Currently Uploaded Resume PDF
              </a>
            )}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="comic-btn bg-[#1d4ed8] text-white font-display font-bold px-6 py-3 rounded-xl text-lg cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Profile & Resume'}
          </button>
        </form>
      </div>
    </div>
  );
}