import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, Sparkles, ArrowRight } from 'lucide-react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { SnoopyTypingDoodle, SnoopyBikeDoodle, HeartPulseStamp, SnoopyMusicStamp } from '../components/SnoopyArt';

export default function ExploreJobs() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ keyword: '', type: '', workMode: '', location: '' });
  const [savedIds, setSavedIds] = useState(() => JSON.parse(localStorage.getItem('snoopySaved') || '[]'));
  const [stats, setStats] = useState({ applied: 0, shortlisted: 0, notifications: 0 });

  const fetchJobs = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v); });
      const { data } = await API.get(`/jobs?${params.toString()}`);
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    if (user) {
      API.get('/profiles/notifications').then(({ data }) => {
        setStats((s) => ({ ...s, notifications: data.filter((n) => !n.readAt).length }));
      }).catch(() => {});

      if (user.role === 'Candidate') {
        API.get('/applications/my').then(({ data }) => {
          setStats((s) => ({
            ...s,
            applied: data.length,
            shortlisted: data.filter((a) => ['Shortlisted', 'Interview', 'Hired'].includes(a.status)).length
          }));
        }).catch(() => {});
      }
    }
  }, [user]);

  const toggleSave = (id) => {
    const updated = savedIds.includes(id) ? savedIds.filter((i) => i !== id) : [...savedIds, id];
    setSavedIds(updated);
    localStorage.setItem('snoopySaved', JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8">
      {/* Starry Night Navy Banner */}
      <section className="night-sky-banner rounded-3xl border-[3px] border-[#0f2544] shadow-[6px_6px_0px_#0f2544] p-7 md:p-10 text-white relative overflow-hidden">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 bg-[#fde047] text-[#0f2544] font-sketch text-lg font-bold px-3.5 py-0.5 rounded-full border-2 border-[#0f2544]">
            <Sparkles className="w-4 h-4" /> Full-Stack Career Portal
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            {user ? `Welcome back, ${user.name.split(' ')[0]}!` : 'Welcome to Snoopy Jobs!'}
          </h1>
          <p className="font-sketch text-xl md:text-2xl text-sky-200">
            Let&apos;s find your next internship or dream role!
          </p>
        </div>

        {/* Search & Filter Bar */}
        <form onSubmit={fetchJobs} className="mt-6 bg-white text-[#0f2544] p-3 rounded-2xl border-2 border-[#0f2544] shadow-[4px_4px_0px_#000] grid grid-cols-1 md:grid-cols-5 gap-2.5">
          <div className="md:col-span-2 flex items-center gap-2 px-3 py-2 bg-sky-50 rounded-xl border border-[#0f2544]/30">
            <Search className="w-4 h-4 text-[#1e3a8a]" />
            <input
              type="text"
              placeholder="Search role, React, Node..."
              value={filters.keyword}
              onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
              className="bg-transparent w-full text-sm focus:outline-none"
            />
          </div>
          <select
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            className="px-3 py-2 bg-sky-50 rounded-xl border border-[#0f2544]/30 text-sm"
          >
            <option value="">All Job Types</option>
            <option value="Internship">Internship</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
          </select>
          <select
            value={filters.workMode}
            onChange={(e) => setFilters({ ...filters, workMode: e.target.value })}
            className="px-3 py-2 bg-sky-50 rounded-xl border border-[#0f2544]/30 text-sm"
          >
            <option value="">Any Work Mode</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-Site">On-Site</option>
          </select>
          <button type="submit" className="comic-btn bg-[#fde047] hover:bg-yellow-300 font-display font-bold text-sm py-2.5 rounded-xl cursor-pointer">
            Search Roles
          </button>
        </form>
      </section>

      {/* Main Two-Column Scrapbook Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Featured Internships & Jobs */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0f2544]">Dashboard</h2>
              <p className="font-sketch text-xl text-[#1e3a8a]">Featured Internships & Jobs ({jobs.length})</p>
            </div>
            {(filters.keyword || filters.type || filters.workMode) && (
              <button
                onClick={() => { setFilters({ keyword: '', type: '', workMode: '', location: '' }); setTimeout(fetchJobs, 50); }}
                className="font-sketch text-lg underline text-blue-800 cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="comic-card p-10 text-center font-sketch text-2xl">Fetching opportunities...</div>
          ) : jobs.length === 0 ? (
            <div className="comic-card p-10 text-center space-y-2">
              <p className="font-display text-xl font-bold">No openings match your search!</p>
              <p className="font-sketch text-lg text-slate-600">Try clearing filters or check back soon.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job, idx) => (
                <div key={job._id} className="comic-card washi-tape p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                  <div className="space-y-3 flex-1">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-[#0f2544]">
                        {job.title} <span className="font-sketch font-normal text-blue-800">— {job.companyId?.name || 'Partner Studio'}</span>
                      </h3>
                    </div>

                    {/* Pill Badges */}
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-sky-100 border-2 border-[#0f2544]">
                        {job.type}
                      </span>
                      <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-amber-100 border-2 border-[#0f2544]">
                        {job.workMode}
                      </span>
                      <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-100 border-2 border-[#0f2544]">
                        {job.compensation}
                      </span>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5">
                      {job.skills?.map((s, i) => (
                        <span key={i} className="text-xs bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-300 font-medium">
                          #{s}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-700">
                        <MapPin className="w-4 h-4 text-red-500" /> {job.location}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleSave(job._id)}
                          className={`px-3 py-1.5 rounded-xl border-2 border-[#0f2544] text-xs font-bold cursor-pointer ${
                            savedIds.includes(job._id) ? 'bg-pink-200' : 'bg-white hover:bg-pink-50'
                          }`}
                        >
                          {savedIds.includes(job._id) ? '♥ Saved' : '♡ Save'}
                        </button>
                        <Link
                          to={`/jobs/${job._id}`}
                          className="comic-btn bg-[#1d4ed8] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center gap-1.5"
                        >
                          View & Apply <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Alternating Snoopy Mascot Sketch */}
                  <div className="hidden sm:flex flex-col items-center justify-center bg-sky-50/80 p-3 rounded-2xl border-2 border-dashed border-[#0f2544]/40">
                    {idx % 2 === 0 ? <SnoopyTypingDoodle /> : <SnoopyBikeDoodle />}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Overview Status Stamps */}
        <aside className="lg:col-span-4 space-y-5">
          <h2 className="text-2xl font-bold text-[#0f2544]">Overview Status</h2>

          {/* Stamp 1: Saved Jobs */}
          <div className="comic-card p-5 text-center space-y-2 bg-white">
            <HeartPulseStamp />
            <p className="font-display text-2xl font-bold text-[#0f2544]">{savedIds.length} Saved Jobs</p>
            <p className="font-sketch text-lg text-slate-600">Bookmarked for quick apply</p>
          </div>

          {/* Stamp 2: In Progress / Applied */}
          <div className="comic-card p-5 text-center space-y-2 bg-white">
            <SnoopyMusicStamp />
            <p className="font-display text-xl font-bold text-[#0f2544]">
              {user?.role === 'Candidate'
                ? `${stats.applied} Applied · ${stats.shortlisted} Shortlisted`
                : 'Live Application Tracker'}
            </p>
            <Link
              to={user ? (user.role === 'Candidate' ? '/candidate/dashboard' : user.role === 'Recruiter' ? '/recruiter/dashboard' : '/admin/dashboard') : '/login'}
              className="inline-block font-sketch text-lg text-blue-700 underline font-bold"
            >
              {user ? 'Open My Dashboard →' : 'Sign in to track status →'}
            </Link>
          </div>

          {/* Stamp 3: Notifications */}
          <Link to={user ? '/notifications' : '/login'} className="comic-card p-5 flex items-center gap-4 bg-white ">
            <div className="w-14 h-14 rounded-2xl bg-[#fde047] border-2 border-[#0f2544] flex items-center justify-center font-display text-3xl font-bold">
              {stats.notifications}
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#0f2544]">Notifications</p>
              <p className="font-sketch text-lg text-slate-600">Status alerts & updates</p>
            </div>
          </Link>
        </aside>
      </div>
    </div>
  );
}