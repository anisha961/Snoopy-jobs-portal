import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapPin, Calendar, Building2, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { SnoopyTypingDoodle } from '../components/SnoopyArt';

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [coverNote, setCoverNote] = useState('');
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    API.get(`/jobs/${id}`)
      .then(({ data }) => setJob(data))
      .catch(() => setStatusMsg({ type: 'error', text: 'Job not found' }));
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setSubmitting(true);
    setStatusMsg({ type: '', text: '' });
    try {
      await API.post(`/applications/${id}`, { coverNote });
      setStatusMsg({ type: 'success', text: 'Application submitted! Track your status in My Status.' });
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to apply. Make sure your resume is uploaded in Upload Resume!'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!job) return <div className="max-w-4xl mx-auto p-10 text-center font-sketch text-2xl">Loading role details...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <Link to="/" className="inline-flex items-center gap-1.5 font-sketch text-xl text-[#0f2544] hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Explore
      </Link>

      <div className="comic-card washi-tape p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row justify-between gap-4 border-b-2 border-dashed border-[#0f2544]/30 pb-6">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-sky-100 border-2 border-[#0f2544]">{job.type}</span>
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-amber-100 border-2 border-[#0f2544]">{job.workMode}</span>
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-100 border-2 border-[#0f2544]">{job.compensation}</span>
            </div>
            <h1 className="text-3xl font-bold text-[#0f2544]">{job.title}</h1>
            <p className="font-sketch text-2xl text-blue-800 flex items-center gap-2">
              <Building2 className="w-5 h-5" /> {job.companyId?.name}
            </p>
          </div>
          <SnoopyTypingDoodle className="w-28 h-24" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-sky-50 p-4 rounded-2xl border-2 border-[#0f2544]">
          <div>
            <span className="text-xs font-bold uppercase text-slate-500">Location</span>
            <p className="font-semibold flex items-center gap-1 mt-0.5"><MapPin className="w-4 h-4 text-red-500" /> {job.location}</p>
          </div>
          <div>
            <span className="text-xs font-bold uppercase text-slate-500">Eligibility</span>
            <p className="font-semibold mt-0.5">{job.eligibility}</p>
          </div>
          <div>
            <span className="text-xs font-bold uppercase text-slate-500">Apply Before</span>
            <p className="font-semibold flex items-center gap-1 mt-0.5">
              <Calendar className="w-4 h-4 text-blue-600" /> {new Date(job.deadline).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold">Role Description</h2>
          <p className="text-slate-700 leading-relaxed whitespace-pre-line">{job.description}</p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold">Required Skills</h2>
          <div className="flex flex-wrap gap-2">
            {job.skills?.map((s, i) => (
              <span key={i} className="px-3 py-1 bg-yellow-100 border-2 border-[#0f2544] rounded-xl text-sm font-bold">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Candidate Application Box */}
        <div className="pt-4 border-t-2 border-[#0f2544]">
          {statusMsg.text && (
            <div className={`p-4 rounded-2xl border-2 border-[#0f2544] mb-4 flex items-center gap-2 font-medium ${
              statusMsg.type === 'success' ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
            }`}>
              {statusMsg.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              <span>{statusMsg.text}</span>
            </div>
          )}

          {!user ? (
            <Link to="/login" className="comic-btn bg-[#fde047] font-display font-bold px-6 py-3 rounded-xl inline-block">
              Login as Candidate to Apply →
            </Link>
          ) : user.role === 'Candidate' ? (
            <form onSubmit={handleApply} className="space-y-3">
              <label className="block font-display font-bold text-lg">Cover Note (Optional)</label>
              <textarea
                rows="3"
                placeholder="Write a quick note to the recruiter about why you're a great fit..."
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                className="w-full p-3 rounded-xl border-2 border-[#0f2544] bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="comic-btn bg-[#1d4ed8] hover:bg-blue-700 text-white font-display font-bold px-6 py-3 rounded-xl cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Application with My Profile Resume'}
              </button>
            </form>
          ) : (
            <p className="font-sketch text-xl text-slate-600">
              Logged in as <strong>{user.role}</strong>. Switch to a Candidate account to apply for openings.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}