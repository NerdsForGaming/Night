import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        // Dummy register
        navigate('/app');
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-center">Create your account</h2>
            <form onSubmit={handleRegister} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-notion-gray mb-1">Full Name</label>
                    <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                        placeholder="Jane Doe"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-notion-gray mb-1">Email</label>
                    <input
                        type="email"
                        className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                        placeholder="student@example.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-notion-gray mb-1">Password</label>
                    <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                        placeholder="••••••••"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-black text-white py-2 rounded-md font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                    Get Started <ArrowRight size={16} />
                </button>
            </form>
            <div className="mt-6 text-center text-sm">
                <span className="text-notion-gray">Already have an account? </span>
                <Link to="/login" className="font-medium hover:underline">Log in</Link>
            </div>
        </div>
    );
};

export default Register;
