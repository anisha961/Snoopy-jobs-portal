import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SnoopyGradLogo } from '../components/SnoopyArt';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Candidate' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await register(form.name, form.email, form.password, form.role);
      if (user.role === 'Recruiter') navigate('/recruiter/company');
      else navigate('/candidate/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="comic-card washi-tape p-8 space-y-6">
        <div className="text-center space-y-2">
          <SnoopyGradLogo className="w-16 h-16 mx-auto" />
          <h1 className="text-3xl font-bold">Join Snoopy Jobs</h1>
          <p className="font-sketch text-xl text-blue-800">Choose your role to get started</p>
        </div>

        {error && (
          <div className="bg-red-100 border-2 border-[#0f2544] text-red-900 p-3 rounded-xl text-sm font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-bold text-sm mb-1">Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
              placeholder="Anisha Dutta"
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">Email Address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
              placeholder="you@university.edu"
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full p-3 rounded-xl border-2 border-[#0f2544]"
              placeholder="At least 6 characters"
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-1">I am registering as a...</label>
            <div className="grid grid-cols-2 gap-3">
              {['Candidate', 'Recruiter'].map((role) => (
                <button
                  type="button"
                  key={role}
                  onClick={() => setForm({ ...form, role })}
                  className={`p-3 rounded-xl border-2 border-[#0f2544] font-display font-bold cursor-pointer ${
                    form.role === role ? 'bg-[#fde047] shadow-[3px_3px_0px_#0f2544]' : 'bg-white'
                  }`}
                >
                  {role === 'Candidate' ? '🎓 Student / Candidate' : '💼 Recruiter'}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="comic-btn w-full bg-[#1d4ed8] text-white font-display font-bold py-3 rounded-xl text-lg cursor-pointer">
            Create Account
          </button>
        </form>

        <p className="text-center font-sketch text-xl">
          Already have an account? <Link to="/login" className="text-blue-700 font-bold underline">Login</Link>
        </p>
      </div>
    </div>
  );
}