import { useEffect, useState } from 'react';
import { ShieldAlert, Ban, CheckCircle, Flag, Bell } from 'lucide-react';
import API from '../services/api';

export function AdminDashboard() {
  const [data, setData] = useState({ stats: {}, users: [], jobs: [] });

  const loadAdmin = () => {
    API.get('/profiles/admin/overview')
      .then(({ data }) => {
        setData({
          stats: data.stats || data,
          users: data.users || [],
          jobs: data.jobs || [],
        });
      })
      .catch(console.error);
  };

  useEffect(() => {
    loadAdmin();
  }, []);

  const toggleBlockUser = async (id) => {
    await API.put(`/profiles/admin/users/${id}/toggle`);
    loadAdmin();
  };

  const toggleFlagJob = async (id) => {
    await API.patch(`/jobs/${id}/flag`).catch(() => API.put(`/jobs/${id}/flag`));
    loadAdmin();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
      <div className="flex items-center gap-3">
        <ShieldAlert className="w-8 h-8 text-blue-800" />
        <div>
          <h1 className="text-3xl font-bold">Admin Moderation & Platform Metrics</h1>
          <p className="font-sketch text-xl text-blue-800">User governance and job moderation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="comic-card p-6 bg-white">
          <p className="font-sketch text-xl text-slate-600">Total Users</p>
          <p className="font-display text-4xl font-bold">{data.stats.totalUsers ?? data.users.length ?? 0}</p>
        </div>
        <div className="comic-card p-6 bg-white">
          <p className="font-sketch text-xl text-slate-600">Total Job Postings</p>
          <p className="font-display text-4xl font-bold">{data.stats.totalJobs ?? data.jobs.length ?? 0}</p>
        </div>
        <div className="comic-card p-6 bg-white">
          <p className="font-sketch text-xl text-slate-600">Total Applications</p>
          <p className="font-display text-4xl font-bold">{data.stats.totalApplications ?? 0}</p>
        </div>
      </div>

      {data.jobs.length > 0 && (
        <div className="comic-card p-6 space-y-4">
          <h2 className="text-2xl font-bold">Moderate Job Listings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b-2 border-[#0f2544]">
                <tr>
                  <th className="py-2">Job Title</th>
                  <th className="py-2">Company</th>
                  <th className="py-2">Status</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.jobs.map((job) => (
                  <tr key={job._id} className="border-b border-slate-200">
                    <td className="py-3 font-bold">{job.title}</td>
                    <td className="py-3">{job.companyId?.name}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border border-[#0f2544] ${job.isFlagged ? 'bg-red-200' : 'bg-emerald-100'}`}>
                        {job.isFlagged ? 'Flagged (Hidden)' : 'Active'}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => toggleFlagJob(job._id)}
                        className="comic-btn bg-white text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Flag className="w-3.5 h-3.5 text-red-600" /> {job.isFlagged ? 'Unflag' : 'Flag Listing'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="comic-card p-6 space-y-4">
        <h2 className="text-2xl font-bold">Manage Users</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b-2 border-[#0f2544]">
              <tr>
                <th className="py-2">Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Role</th>
                <th className="py-2 text-right">Access</th>
              </tr>
            </thead>
            <tbody>
              {data.users.map((u) => (
                <tr key={u._id} className="border-b border-slate-200">
                  <td className="py-3 font-bold">{u.name}</td>
                  <td className="py-3">{u.email}</td>
                  <td className="py-3">{u.role}</td>
                  <td className="py-3 text-right">
                    {u.role !== 'Admin' && (
                      <button
                        onClick={() => toggleBlockUser(u._id)}
                        className={`comic-btn text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer ${
                          u.isBlocked ? 'bg-emerald-200' : 'bg-red-100'
                        }`}
                      >
                        {u.isBlocked ? <><CheckCircle className="w-3.5 h-3.5" /> Unblock</> : <><Ban className="w-3.5 h-3.5" /> Block</>}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function NotificationsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get('/profiles/notifications').then(({ data }) => setItems(data)).catch(console.error);
  }, []);

  const markAllRead = async () => {
    await API.put('/profiles/notifications/read');
    setItems(items.map((n) => ({ ...n, readAt: n.readAt || new Date().toISOString() })));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Bell className="w-7 h-7 text-blue-800" /> Notification Alerts
        </h1>
        {items.some((n) => !n.readAt) && (
          <button onClick={markAllRead} className="comic-btn bg-[#fde047] text-xs font-bold px-4 py-2 rounded-xl cursor-pointer">
            Mark All Read
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="comic-card p-8 text-center font-sketch text-2xl">All caught up! No notifications yet.</div>
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <div key={n._id} className={`comic-card p-5 ${n.readAt ? 'bg-white/75' : 'bg-yellow-50'}`}>
              <h2 className="font-bold text-lg">{n.title}</h2>
              <p className="text-sm text-slate-700">{n.body}</p>
              <span className="text-xs text-slate-500">{new Date(n.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}