import { Clock, BookOpen, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Good afternoon, Toeesh.</h1>
                <p className="text-notion-gray">You have 3 assignments due this week.</p>
            </header>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-md">
                            <Clock size={20} />
                        </div>
                        <span className="font-medium text-sm text-notion-gray">Study Time</span>
                    </div>
                    <div className="text-2xl font-bold">12.5 hrs</div>
                    <div className="text-xs text-green-600 mt-1">↑ 15% from last week</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-purple-50 text-purple-600 rounded-md">
                            <BookOpen size={20} />
                        </div>
                        <span className="font-medium text-sm text-notion-gray">Modules Completed</span>
                    </div>
                    <div className="text-2xl font-bold">8/24</div>
                    <div className="text-xs text-notion-gray mt-1">33% completion</div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-green-50 text-green-600 rounded-md">
                            <CheckCircle size={20} />
                        </div>
                        <span className="font-medium text-sm text-notion-gray">Avg. Test Score</span>
                    </div>
                    <div className="text-2xl font-bold">88%</div>
                    <div className="text-xs text-green-600 mt-1">Top 10% of class</div>
                </div>
            </div>

            {/* Continue Learning */}
            <section className="mb-10">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">Continue Learning</h2>
                    <Link to="/app/course/physics" className="text-sm text-notion-gray hover:text-black flex items-center gap-1">
                        View all <ArrowRight size={14} />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link to="/app/course/physics" className="group block bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">⚛️</div>
                            <span className="text-xs font-medium bg-gray-100 px-2 py-1 rounded text-notion-gray">Physics</span>
                        </div>
                        <h3 className="font-bold text-lg mb-1 group-hover:text-blue-600 transition-colors">Electrostatics</h3>
                        <p className="text-sm text-notion-gray mb-4">Module 3 • Electric Potential</p>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-orange-400 h-full w-3/4 rounded-full"></div>
                        </div>
                    </Link>
                    <Link to="/app/course/math" className="group block bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">📐</div>
                            <span className="text-xs font-medium bg-gray-100 px-2 py-1 rounded text-notion-gray">Math</span>
                        </div>
                        <h3 className="font-bold text-lg mb-1 group-hover:text-blue-600 transition-colors">Calculus</h3>
                        <p className="text-sm text-notion-gray mb-4">Module 5 • Integration</p>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-blue-400 h-full w-1/2 rounded-full"></div>
                        </div>
                    </Link>
                </div>
            </section>

            {/* Upcoming Tasks */}
            <section>
                <h2 className="text-xl font-bold mb-4">Upcoming Tasks</h2>
                <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
                    <div className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
                        <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                        <div className="flex-1">
                            <h4 className="font-medium">Physics Lab Report</h4>
                            <p className="text-xs text-notion-gray">Due Tomorrow • 11:59 PM</p>
                        </div>
                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded font-medium">High Priority</span>
                    </div>
                    <div className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
                        <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                        <div className="flex-1">
                            <h4 className="font-medium">Math Problem Set 4</h4>
                            <p className="text-xs text-notion-gray">Due Friday • 5:00 PM</p>
                        </div>
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded font-medium">Medium</span>
                    </div>
                    <div className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
                        <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                        <div className="flex-1">
                            <h4 className="font-medium">Chemistry Revision</h4>
                            <p className="text-xs text-notion-gray">Scheduled for Saturday</p>
                        </div>
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded font-medium">Low</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
