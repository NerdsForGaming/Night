import { BookOpen, CheckCircle, Brain, Layout, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-notion-bg text-notion-black font-sans selection:bg-notion-blue selection:text-notion-black">
            {/* Navbar */}
            <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-md font-bold text-lg">N</div>
                    <span className="font-bold text-xl tracking-tight">Night</span>
                </div>
                <div className="flex items-center gap-6 text-sm font-medium text-notion-gray">
                    <a href="#" className="hover:text-notion-black transition-colors">Features</a>
                    <a href="#" className="hover:text-notion-black transition-colors">Testimonials</a>
                    <a href="#" className="hover:text-notion-black transition-colors">Pricing</a>
                    <Link to="/login" className="text-notion-black hover:bg-gray-100 px-3 py-1.5 rounded-md transition-colors">Log in</Link>
                    <Link to="/register" className="bg-black text-white px-4 py-1.5 rounded-md hover:bg-gray-800 transition-colors">Get Night free</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-notion-blue text-blue-700 text-xs font-medium mb-6 border border-blue-100">
                    <Star size={12} className="fill-current" />
                    <span>New: AI-powered flashcards</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
                    Master Your <span className="relative inline-block">
                        Classes.
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-notion-yellow -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" opacity="0.8" />
                        </svg>
                    </span>
                </h1>
                <p className="text-xl text-notion-gray max-w-2xl mx-auto mb-10 font-medium">
                    The all-in-one workspace for students. Organize assignments, generate flashcards, and ace your exams with AI.
                </p>
                <div className="flex items-center justify-center gap-4">
                    <Link to="/register" className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-all flex items-center gap-2 shadow-sm hover:shadow-md">
                        Start Learning Free <ArrowRight size={18} />
                    </Link>
                    <button className="text-notion-gray hover:text-notion-black px-6 py-3 font-medium transition-colors flex items-center gap-2">
                        <Layout size={18} /> View Demo
                    </button>
                </div>
            </header>

            {/* Dashboard Mockup */}
            <section className="max-w-6xl mx-auto px-6 mb-24">
                <div className="relative rounded-xl border border-gray-200 shadow-xl bg-white overflow-hidden">
                    {/* Window Controls */}
                    <div className="h-8 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400 opacity-50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400 opacity-50"></div>
                    </div>

                    {/* App Content */}
                    <div className="flex h-[600px]">
                        {/* Sidebar */}
                        <div className="w-64 bg-gray-50 border-r border-gray-100 p-4 hidden md:block">
                            <div className="flex items-center gap-2 mb-6 text-notion-gray">
                                <div className="w-5 h-5 bg-gray-200 rounded"></div>
                                <span className="text-sm font-medium">Toeesh's Workspace</span>
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 px-2 py-1.5 bg-gray-200 rounded text-sm font-medium text-notion-black">
                                    <Layout size={16} /> Dashboard
                                </div>
                                <div className="flex items-center gap-2 px-2 py-1.5 text-notion-gray hover:bg-gray-100 rounded text-sm transition-colors">
                                    <BookOpen size={16} /> Physics
                                </div>
                                <div className="flex items-center gap-2 px-2 py-1.5 text-notion-gray hover:bg-gray-100 rounded text-sm transition-colors">
                                    <Brain size={16} /> Flashcards
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="flex-1 p-8 overflow-y-auto bg-white relative">
                            {/* Handwritten Note */}
                            <div className="absolute top-10 right-10 transform rotate-6 hidden lg:block">
                                <div className="font-hand text-blue-600 text-xl flex items-center gap-2">
                                    <ArrowRight className="transform rotate-180" />
                                    <span>Physics Test on Friday!</span>
                                </div>
                            </div>

                            <div className="max-w-3xl mx-auto">
                                <div className="h-32 w-full bg-gradient-to-r from-pink-100 to-blue-100 rounded-lg mb-8 opacity-50"></div>
                                <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
                                    <span className="text-3xl">⚛️</span> Physics - Electrostatics
                                </h2>

                                {/* Toggle List */}
                                <div className="space-y-4 mb-12">
                                    <div className="flex items-start gap-2 group cursor-pointer">
                                        <div className="mt-1.5 text-notion-gray group-hover:bg-gray-100 rounded p-0.5 transition-colors">▶</div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-lg border-b border-gray-100 pb-2">Electric Charges and Fields</h3>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2 group cursor-pointer">
                                        <div className="mt-1.5 text-notion-gray group-hover:bg-gray-100 rounded p-0.5 transition-colors transform rotate-90">▶</div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-lg border-b border-gray-100 pb-2">Electrostatic Potential</h3>
                                            <div className="pl-2 pt-2 space-y-2">
                                                <div className="flex items-center gap-2 text-sm text-notion-gray">
                                                    <input type="checkbox" checked className="rounded text-black focus:ring-0" readOnly />
                                                    <span className="line-through">Define potential difference</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-notion-black">
                                                    <input type="checkbox" className="rounded text-black focus:ring-0" readOnly />
                                                    <span>Derive potential due to a dipole</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Kanban Board */}
                                <h3 className="text-xl font-bold mb-4">Assignments</h3>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="bg-gray-50 p-3 rounded-md">
                                        <div className="text-xs font-medium text-notion-gray mb-2 uppercase tracking-wider">To Do</div>
                                        <div className="bg-white p-3 rounded shadow-sm border border-gray-200 text-sm mb-2">
                                            Lab Report: Optics
                                            <div className="mt-2 flex items-center gap-1">
                                                <span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-xs rounded">Urgent</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 p-3 rounded-md">
                                        <div className="text-xs font-medium text-notion-gray mb-2 uppercase tracking-wider">In Progress</div>
                                        <div className="bg-white p-3 rounded shadow-sm border border-gray-200 text-sm mb-2">
                                            Chapter 2 Problems
                                            <div className="mt-2 flex items-center gap-1">
                                                <span className="px-1.5 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded">Due Tmrw</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 p-3 rounded-md">
                                        <div className="text-xs font-medium text-notion-gray mb-2 uppercase tracking-wider">Done</div>
                                        <div className="bg-white p-3 rounded shadow-sm border border-gray-200 text-sm mb-2 opacity-60">
                                            Mock Test 1
                                            <div className="mt-2 flex items-center gap-1">
                                                <span className="px-1.5 py-0.5 bg-green-100 text-green-700 text-xs rounded">92%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="max-w-6xl mx-auto px-6 py-20">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-6 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all group">
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                            <Brain size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Adaptive Tests</h3>
                        <p className="text-notion-gray">
                            Mock tests that adapt to your skill level. Focus on what you don't know, not what you do.
                        </p>
                    </div>
                    <div className="p-6 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all group">
                        <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center text-yellow-600 mb-4 group-hover:scale-110 transition-transform">
                            <CheckCircle size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Smart Flashcards</h3>
                        <p className="text-notion-gray">
                            Turn your notes into flashcards instantly. Spaced repetition ensures you never forget.
                        </p>
                    </div>
                    <div className="p-6 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all group">
                        <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
                            <BookOpen size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Course Authoring</h3>
                        <p className="text-notion-gray">
                            Create custom course layouts for any syllabus. Organize your learning path visually.
                        </p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-100 py-12 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-black text-white flex items-center justify-center rounded font-bold text-xs">N</div>
                        <span className="font-bold text-lg">Night</span>
                    </div>
                    <div className="text-sm text-notion-gray">
                        © 2024 Night Learning Inc.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
