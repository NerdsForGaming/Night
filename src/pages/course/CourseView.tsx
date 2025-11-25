import { useState } from 'react';
import { ChevronRight, PlayCircle, FileText, CheckCircle, Download, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CourseView = () => {
    const [activeTab, setActiveTab] = useState('modules');
    const navigate = useNavigate();

    return (
        <div>
            {/* Course Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-notion-gray mb-4">
                    <span>Courses</span>
                    <ChevronRight size={14} />
                    <span>Science</span>
                    <ChevronRight size={14} />
                    <span className="text-notion-black font-medium">Physics</span>
                </div>

                <div className="h-48 w-full bg-gradient-to-r from-orange-100 to-red-100 rounded-xl mb-6 flex items-end p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl">⚛️</div>
                    <div>
                        <h1 className="text-4xl font-bold mb-2">Physics Class 12</h1>
                        <p className="text-notion-black/70 font-medium">CBSE Board • 2024-25</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 border-b border-gray-200 pb-1">
                    <button
                        onClick={() => setActiveTab('modules')}
                        className={`px-4 py-2 font-medium text-sm transition-colors ${activeTab === 'modules' ? 'border-b-2 border-black text-black' : 'text-notion-gray hover:text-notion-black'}`}
                    >
                        Modules
                    </button>
                    <button
                        onClick={() => setActiveTab('assignments')}
                        className={`px-4 py-2 font-medium text-sm transition-colors ${activeTab === 'assignments' ? 'border-b-2 border-black text-black' : 'text-notion-gray hover:text-notion-black'}`}
                    >
                        Assignments
                    </button>
                    <button
                        onClick={() => setActiveTab('resources')}
                        className={`px-4 py-2 font-medium text-sm transition-colors ${activeTab === 'resources' ? 'border-b-2 border-black text-black' : 'text-notion-gray hover:text-notion-black'}`}
                    >
                        Resources
                    </button>
                    <button
                        onClick={() => setActiveTab('grades')}
                        className={`px-4 py-2 font-medium text-sm transition-colors ${activeTab === 'grades' ? 'border-b-2 border-black text-black' : 'text-notion-gray hover:text-notion-black'}`}
                    >
                        Grades
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="min-h-[400px]">
                {activeTab === 'modules' && (
                    <div className="space-y-6">
                        {/* Module 1 */}
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                            <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                                <h3 className="font-bold text-lg">Unit 1: Electrostatics</h3>
                                <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-1 rounded">Completed</span>
                            </div>
                            <div className="divide-y divide-gray-100">
                                <div className="p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer">
                                    <CheckCircle size={18} className="text-green-500" />
                                    <div className="flex-1">
                                        <h4 className="font-medium text-sm">Electric Charges and Fields</h4>
                                    </div>
                                    <span className="text-xs text-notion-gray">45 mins</span>
                                </div>
                                <div className="p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer">
                                    <CheckCircle size={18} className="text-green-500" />
                                    <div className="flex-1">
                                        <h4 className="font-medium text-sm">Electrostatic Potential and Capacitance</h4>
                                    </div>
                                    <span className="text-xs text-notion-gray">1 hr 15 mins</span>
                                </div>
                            </div>
                        </div>

                        {/* Module 2 */}
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden ring-1 ring-black/5">
                            <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                                <h3 className="font-bold text-lg">Unit 2: Current Electricity</h3>
                                <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded">In Progress</span>
                            </div>
                            <div className="divide-y divide-gray-100">
                                <div className="p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer bg-blue-50/30">
                                    <PlayCircle size={18} className="text-blue-600" />
                                    <div className="flex-1">
                                        <h4 className="font-medium text-sm text-blue-700">Electric Current and Ohm's Law</h4>
                                    </div>
                                    <button
                                        onClick={() => navigate('/app/learning')}
                                        className="text-xs bg-black text-white px-2 py-1 rounded hover:bg-gray-800 transition-colors"
                                    >
                                        Resume
                                    </button>
                                </div>
                                <div className="p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer opacity-60">
                                    <FileText size={18} className="text-notion-gray" />
                                    <div className="flex-1">
                                        <h4 className="font-medium text-sm">Kirchhoff's Laws</h4>
                                    </div>
                                    <span className="text-xs text-notion-gray">Locked</span>
                                </div>
                                <div className="p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer opacity-60">
                                    <FileText size={18} className="text-notion-gray" />
                                    <div className="flex-1">
                                        <h4 className="font-medium text-sm">Wheatstone Bridge</h4>
                                    </div>
                                    <span className="text-xs text-notion-gray">Locked</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'assignments' && (
                    <div className="space-y-4">
                        <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-lg mb-1">Electrostatics Problem Set</h3>
                                <p className="text-sm text-notion-gray">Due Tomorrow • 15 Questions</p>
                            </div>
                            <button className="px-4 py-2 bg-black text-white rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">Start</button>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-between opacity-60">
                            <div>
                                <h3 className="font-bold text-lg mb-1">Lab Report: Ohm's Law</h3>
                                <p className="text-sm text-notion-gray">Submitted • Graded</p>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm font-medium">95/100</span>
                        </div>
                    </div>
                )}

                {activeTab === 'resources' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer group">
                            <div className="w-10 h-10 bg-red-50 text-red-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <FileText size={20} />
                            </div>
                            <h3 className="font-bold mb-1">NCERT Textbook PDF</h3>
                            <p className="text-sm text-notion-gray mb-4">Chapter 1 & 2</p>
                            <div className="flex items-center gap-2 text-xs font-medium text-blue-600">
                                <Download size={14} /> Download
                            </div>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer group">
                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <ExternalLink size={20} />
                            </div>
                            <h3 className="font-bold mb-1">PhET Simulation</h3>
                            <p className="text-sm text-notion-gray mb-4">Charges and Fields</p>
                            <div className="flex items-center gap-2 text-xs font-medium text-blue-600">
                                Open Link <ExternalLink size={12} />
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'grades' && (
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-notion-gray font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3">Assessment</th>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Score</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                <tr>
                                    <td className="px-6 py-4 font-medium">Unit Test 1</td>
                                    <td className="px-6 py-4 text-notion-gray">Oct 15, 2024</td>
                                    <td className="px-6 py-4 font-bold">28/30</td>
                                    <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Passed</span></td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 font-medium">Lab Practical</td>
                                    <td className="px-6 py-4 text-notion-gray">Oct 20, 2024</td>
                                    <td className="px-6 py-4 font-bold">18/20</td>
                                    <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Passed</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CourseView;
