import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Dummy login
        navigate('/app');
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-center">Welcome back</h2>
            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-notion-gray mb-1">Email</label>
                    <input
                        type="email"
                        className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                        placeholder="student@example.com"
                        defaultValue="student@night.ai"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-notion-gray mb-1">Password</label>
                    <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                        placeholder="••••••••"
                        defaultValue="password"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-black text-white py-2 rounded-md font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                    Log in <ArrowRight size={16} />
                </button>
            </form>
            <div className="mt-6 text-center text-sm">
                <span className="text-notion-gray">Don't have an account? </span>
                <Link to="/register" className="font-medium hover:underline">Sign up</Link>
            </div>
        </div>
    );
};

export default Login;
