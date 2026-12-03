import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SnoopyGradLogo } from '../components/SnoopyArt';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login(email, password);
      if (user.role === 'Recruiter') navigate('/recruiter/dashboard');
      else if (user.role === 'Admin') navigate('/admin/dashboard');
      else navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('Demo@1234');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="comic-card washi-tape p-8 space-y-6">
        <div className="text-center space-y-2">
          <SnoopyGradLogo className="w-16 h-16 mx-auto" />
          <h1 className="text-3xl font-bold">Welcome Back!</h1>
          <p className="font-sketch text-xl text-blue-800">Sign in to Snoopy Jobs</p>
        </div>

        {error && (
          <div className="bg-red-100 border-2 border-[#0f2544] text-red-900 p-3 rounded-xl text-sm font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-bold text-sm mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="comic-btn w-full bg-[#fde047] font-display font-bold py-3 rounded-xl text-lg cursor-pointer">
            Sign In
          </button>
        </form>

        {/* 1-Click Viva Demo Credentials */}
        <div className="bg-sky-50 p-4 rounded-2xl border-2 border-dashed border-[#0f2544] space-y-2">
          <p className="font-sketch text-lg font-bold text-center">1-Click Demo Accounts (Password: Demo@1234)</p>
          <div className="grid grid-cols-3 gap-2">
            <button type="button" onClick={() => fillDemo('candidate@student.com')} className="comic-btn bg-white text-xs font-bold py-2 rounded-lg cursor-pointer">
              Candidate
            </button>
            <button type="button" onClick={() => fillDemo('recruiter@techcorp.com')} className="comic-btn bg-white text-xs font-bold py-2 rounded-lg cursor-pointer">
              Recruiter
            </button>
            <button type="button" onClick={() => fillDemo('admin@portal.com')} className="comic-btn bg-white text-xs font-bold py-2 rounded-lg cursor-pointer">
              Admin
            </button>
          </div>
        </div>

        <p className="text-center font-sketch text-xl">
          New here? <Link to="/register" className="text-blue-700 font-bold underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}