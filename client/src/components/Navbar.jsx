import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SnoopyGradLogo } from './SnoopyArt';
import API from '../services/api';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    API.get('/profiles/notifications')
      .then(({ data }) => {
        setUnreadCount(data.filter((n) => !n.readAt).length);
      })
      .catch(() => {});
  }, [user, location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = (path) =>
    `font-sketch text-xl px-3 py-1 rounded-xl transition ${
      location.pathname === path
        ? 'bg-[#0f2544] text-white font-bold underline decoration-wavy decoration-yellow-300'
        : 'text-[#0f2544] hover:bg-white/70'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#bde0fe]/95 backdrop-blur border-b-[3px] border-[#0f2544] px-4 md:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-white p-1.5 rounded-2xl border-2 border-[#0f2544] shadow-[3px_3px_0px_#0f2544] group-hover:-rotate-3 transition">
            <SnoopyGradLogo className="w-10 h-10" />
          </div>
          <div>
            <span className="font-display text-2xl font-bold tracking-tight text-[#0f2544] block leading-none">
              SNOOPY JOBS
            </span>
            <span className="font-sketch text-sm text-[#1e3a8a]">
              Campus & Career Launchpad
            </span>
          </div>
        </Link>

        {/* Role-Specific Links */}
        <nav className="flex flex-wrap items-center gap-2 md:gap-4">
          <Link to="/" className={navLinkClass('/')}>Explore</Link>

          {user?.role === 'Candidate' && (
            <>
              <Link to="/candidate/dashboard" className={navLinkClass('/candidate/dashboard')}>My Status</Link>
              <Link to="/candidate/profile" className={navLinkClass('/candidate/profile')}>Upload Resume</Link>
            </>
          )}

          {user?.role === 'Recruiter' && (
            <>
              <Link to="/recruiter/dashboard" className={navLinkClass('/recruiter/dashboard')}>Recruiter Hub</Link>
              <Link to="/recruiter/post-job" className={navLinkClass('/recruiter/post-job')}>Post Job</Link>
              <Link to="/recruiter/company" className={navLinkClass('/recruiter/company')}>Company Profile</Link>
            </>
          )}

          {user?.role === 'Admin' && (
            <Link to="/admin/dashboard" className={navLinkClass('/admin/dashboard')}>Admin Panel</Link>
          )}

          {user ? (
            <div className="flex items-center gap-3 pl-2 border-l-2 border-[#0f2544]/20">
              <Link
                to="/notifications"
                className="relative bg-white p-2 rounded-xl border-2 border-[#0f2544] shadow-[2px_2px_0px_#0f2544] hover:bg-yellow-100"
                title="Notifications"
              >
                <Bell className="w-5 h-5 text-[#0f2544]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full border border-[#0f2544] flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Link>

              <span className="hidden sm:inline-block font-sketch text-lg bg-yellow-200 px-2.5 py-0.5 rounded-lg border border-[#0f2544]">
                {user.role}
              </span>

              <button
                onClick={handleLogout}
                className="comic-btn bg-white hover:bg-red-100 text-[#0f2544] font-sketch text-lg px-3.5 py-1 rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="comic-btn bg-white font-sketch text-lg px-4 py-1 rounded-xl">
                Login
              </Link>
              <Link to="/register" className="comic-btn bg-[#fde047] font-sketch text-lg font-bold px-4 py-1 rounded-xl flex items-center gap-1">
                <Sparkles className="w-4 h-4" /> Join Free
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}