import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Trash2, Clock, CheckCircle2 } from 'lucide-react';
import API from '../services/api';
import { SnoopyMusicStamp } from '../components/SnoopyArt';

const statusBadge = {
  Applied: 'bg-sky-100 text-sky-900',
  'Under Review': 'bg-amber-100 text-amber-900',
  Shortlisted: 'bg-purple-100 text-purple-900',
  Interview: 'bg-indigo-100 text-indigo-900',
  Hired: 'bg-emerald-200 text-emerald-950',
  Rejected: 'bg-red-100 text-red-900',
};

export default function CandidateDashboard() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApps = () => {
    API.get('/applications/my')
      .then(({ data }) => setApps(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadApps();
  }, []);

  const handleWithdraw = async (id) => {
    if (!window.confirm('Withdraw this application?')) return;
    try {
      await API.delete(`/applications/${id}`);
      setApps(apps.filter((a) => a._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Cannot withdraw this application');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0f2544]">My Application Tracker</h1>
          <p className="font-sketch text-xl text-blue-800">Follow your progress from Applied to Hired</p>
        </div>
        <Link to="/candidate/profile" className="comic-btn bg-[#fde047] font-display font-bold px-5 py-2.5 rounded-xl">
          Update Profile & Resume →
        </Link>
      </div>

      {loading ? (
        <div className="comic-card p-8 text-center font-sketch text-2xl">Loading your applications...</div>
      ) : apps.length === 0 ? (
        <div className="comic-card p-10 text-center space-y-4">
          <SnoopyMusicStamp />
          <h2 className="text-2xl font-bold">No applications yet!</h2>
          <p className="font-sketch text-xl text-slate-600">Upload your PDF resume first, then apply to your favorite roles.</p>
          <Link to="/" className="comic-btn bg-[#1d4ed8] text-white font-display font-bold px-6 py-2.5 rounded-xl inline-block">
            Browse Openings
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {apps.map((app) => (
            <div key={app._id} className="comic-card washi-tape p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-xl font-bold">{app.jobId?.title || 'Role Removed'}</h2>
                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold border-2 border-[#0f2544] ${statusBadge[app.status] || 'bg-slate-100'}`}>
                    {app.status}
                  </span>
                </div>
                <p className="font-sketch text-lg text-blue-800">
                  {app.jobId?.companyId?.name} · {app.jobId?.location} ({app.jobId?.type})
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Applied on {new Date(app.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {app.resumeSnapshotUrl && (
                  <a
                    href={`http://localhost:5000${app.resumeSnapshotUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="comic-btn bg-white text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center gap-1.5"
                  >
                    <FileText className="w-4 h-4 text-blue-700" /> Submitted PDF
                  </a>
                )}

                {['Applied', 'Under Review'].includes(app.status) ? (
                  <button
                    onClick={() => handleWithdraw(app._id)}
                    className="comic-btn bg-red-100 hover:bg-red-200 text-red-900 text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" /> Withdraw
                  </button>
                ) : (
                  <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Locked in Pipeline
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}