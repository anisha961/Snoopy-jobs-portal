import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, PlusCircle, FileText, Trash2 } from 'lucide-react';
import API from '../services/api';

const PIPELINE_STAGES = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Hired', 'Rejected'];

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApps, setLoadingApps] = useState(false);

  const loadJobs = () => {
    API.get('/jobs/recruiter/mine').then(({ data }) => {
      setJobs(data);
      if (data.length > 0 && !selectedJobId) {
        handleSelectJob(data[0]._id);
      }
    }).catch(console.error);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleSelectJob = async (jobId) => {
    setSelectedJobId(jobId);
    setLoadingApps(true);
    try {
      const { data } = await API.get(`/applications/job/${jobId}`);
      setApplicants(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingApps(false);
    }
  };

  const handleStatusChange = async (appId, newStatus) => {
    try {
      await API.patch(`/applications/${appId}/status`, { status: newStatus });
      setApplicants(applicants.map((a) => (a._id === appId ? { ...a, status: newStatus } : a)));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Delete this job listing?')) return;
    await API.delete(`/jobs/${jobId}`);
    setJobs(jobs.filter((j) => j._id !== jobId));
    if (selectedJobId === jobId) {
      setSelectedJobId(null);
      setApplicants([]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Recruiter Hiring Hub</h1>
          <p className="font-sketch text-xl text-blue-800">Review resumes and move candidates through your pipeline</p>
        </div>
        <div className="flex gap-3">
          <Link to="/recruiter/company" className="comic-btn bg-white font-display font-bold px-4 py-2.5 rounded-xl">
            Company Profile
          </Link>
          <Link to="/recruiter/post-job" className="comic-btn bg-[#fde047] font-display font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5">
            <PlusCircle className="w-4 h-4" /> Post New Opening
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Posted Jobs List */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-display text-xl font-bold">My Posted Roles ({jobs.length})</h2>
          {jobs.length === 0 ? (
            <div className="comic-card p-6 text-center space-y-2">
              <p className="font-bold">No jobs posted yet.</p>
              <Link to="/recruiter/post-job" className="text-blue-700 underline font-sketch text-lg">Post your first role →</Link>
            </div>
          ) : (
            jobs.map((job) => (
              <div
                key={job._id}
                onClick={() => handleSelectJob(job._id)}
                className={`comic-card p-4 cursor-pointer ${
                  selectedJobId === job._id ? 'bg-yellow-100' : 'bg-white'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-bold text-lg">{job.title}</h3>
                    <p className="text-xs text-slate-600">{job.type} · {job.workMode} · {job.location}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDeleteJob(job._id); }}
                    className="text-red-600 hover:bg-red-100 p-1.5 rounded-lg"
                    title="Delete Listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right: Applicant Pipeline */}
        <div className="lg:col-span-8 space-y-4">
          <h2 className="font-display text-xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-700" /> Applicants for Selected Role ({applicants.length})
          </h2>

          {loadingApps ? (
            <div className="comic-card p-8 text-center font-sketch text-2xl">Loading applicants...</div>
          ) : applicants.length === 0 ? (
            <div className="comic-card p-8 text-center font-sketch text-xl text-slate-600">
              No candidates have applied to this opening yet.
            </div>
          ) : (
            <div className="space-y-4">
              {applicants.map((app) => (
                <div key={app._id} className="comic-card p-5 space-y-3">
                  <div className="flex flex-wrap justify-between items-start gap-3">
                    <div>
                      <h3 className="text-xl font-bold">{app.candidateId?.name}</h3>
                      <p className="text-sm text-slate-600">{app.candidateId?.email}</p>
                      {app.coverNote && (
                        <p className="mt-2 text-sm bg-sky-50 p-3 rounded-xl border border-[#0f2544]/20 italic">
                          &ldquo;{app.coverNote}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {app.resumeSnapshotUrl && (
                        <a
                          href={`http://localhost:5000${app.resumeSnapshotUrl}`}
                          target="_blank"
                          rel="noreferrer"
                          className="comic-btn bg-white text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center gap-1"
                        >
                          <FileText className="w-4 h-4 text-blue-700" /> View Resume PDF
                        </a>
                      )}

                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app._id, e.target.value)}
                        className="px-3 py-2 rounded-xl border-2 border-[#0f2544] bg-[#fde047] font-bold text-xs cursor-pointer"
                      >
                        {PIPELINE_STAGES.map((stage) => (
                          <option key={stage} value={stage}>{stage}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}