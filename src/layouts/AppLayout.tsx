import { Outlet, NavLink, Link } from 'react-router-dom';
import { Layout, BookOpen, Brain, CheckCircle, Settings, LogOut, Plus } from 'lucide-react';

const AppLayout = () => {
    return (
        <div className="min-h-screen bg-notion-bg flex font-sans text-notion-black">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col h-screen sticky top-0">
                <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center gap-2 px-2 py-1 hover:bg-gray-200 rounded cursor-pointer transition-colors">
                        <div className="w-5 h-5 bg-purple-100 text-purple-600 rounded flex items-center justify-center text-xs font-bold">T</div>
                        <span className="text-sm font-medium truncate">Toeesh's Workspace</span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-6">
                    {/* Main Navigation */}
                    <div className="space-y-0.5">
                        <NavLink
                            to="/app"
                            end
                            className={({ isActive }) => `flex items-center gap-2 px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'bg-gray-200 font-medium text-notion-black' : 'text-notion-gray hover:bg-gray-100'}`}
                        >
                            <Layout size={18} /> Dashboard
                        </NavLink>
                        <NavLink
                            to="/app/flashcards"
                            className={({ isActive }) => `flex items-center gap-2 px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'bg-gray-200 font-medium text-notion-black' : 'text-notion-gray hover:bg-gray-100'}`}
                        >
                            <Brain size={18} /> Flashcards
                        </NavLink>
                        <NavLink
                            to="/app/tests"
                            className={({ isActive }) => `flex items-center gap-2 px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'bg-gray-200 font-medium text-notion-black' : 'text-notion-gray hover:bg-gray-100'}`}
                        >
                            <CheckCircle size={18} /> Mock Tests
                        </NavLink>
                    </div>

                    {/* Courses */}
                    <div>
                        <div className="px-3 mb-1 text-xs font-medium text-notion-gray uppercase tracking-wider flex items-center justify-between group">
                            <span>Courses</span>
                            <button className="opacity-0 group-hover:opacity-100 hover:bg-gray-200 rounded p-0.5 transition-all">
                                <Plus size={12} />
                            </button>
                        </div>
                        <div className="space-y-0.5">
                            <NavLink
                                to="/app/course/physics"
                                className={({ isActive }) => `flex items-center gap-2 px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'bg-gray-200 font-medium text-notion-black' : 'text-notion-gray hover:bg-gray-100'}`}
                            >
                                <BookOpen size={18} /> Physics
                            </NavLink>
                            <NavLink
                                to="/app/course/chemistry"
                                className={({ isActive }) => `flex items-center gap-2 px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'bg-gray-200 font-medium text-notion-black' : 'text-notion-gray hover:bg-gray-100'}`}
                            >
                                <BookOpen size={18} /> Chemistry
                            </NavLink>
                            <NavLink
                                to="/app/course/math"
                                className={({ isActive }) => `flex items-center gap-2 px-3 py-1.5 text-sm rounded transition-colors ${isActive ? 'bg-gray-200 font-medium text-notion-black' : 'text-notion-gray hover:bg-gray-100'}`}
                            >
                                <BookOpen size={18} /> Mathematics
                            </NavLink>
                        </div>
                    </div>
                </div>

                <div className="p-2 border-t border-gray-200">
                    <NavLink
                        to="/settings"
                        className="flex items-center gap-2 px-3 py-1.5 text-sm text-notion-gray hover:bg-gray-100 rounded transition-colors"
                    >
                        <Settings size={18} /> Settings
                    </NavLink>
                    <Link
                        to="/login"
                        className="flex items-center gap-2 px-3 py-1.5 text-sm text-notion-gray hover:bg-gray-100 rounded transition-colors"
                    >
                        <LogOut size={18} /> Log out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto h-screen">
                <div className="max-w-4xl mx-auto p-8 md:p-12">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AppLayout;
