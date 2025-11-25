import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div className="min-h-screen bg-notion-bg flex flex-col items-center justify-center p-4 font-sans text-notion-black">
            <div className="mb-8 text-center">
                <Link to="/" className="inline-flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-md font-bold text-lg">N</div>
                    <span className="font-bold text-xl tracking-tight">Night</span>
                </Link>
                <p className="text-notion-gray text-sm">Your personal AI tutor.</p>
            </div>

            <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-8">
                <Outlet />
            </div>

            <footer className="mt-8 text-center text-xs text-notion-gray">
                &copy; 2024 Night Learning Inc.
            </footer>
        </div>
    );
};

export default AuthLayout;
