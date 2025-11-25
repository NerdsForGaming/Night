import { Clock, ChevronLeft, ChevronRight, Flag } from 'lucide-react';

const MockTestView = () => {
    return (
        <div className="max-w-4xl mx-auto">
            {/* Test Header */}
            <header className="bg-white border border-gray-200 rounded-xl p-4 mb-6 flex items-center justify-between sticky top-0 z-10 shadow-sm">
                <div>
                    <h1 className="font-bold text-lg">Full Mock Test 1: Physics</h1>
                    <div className="text-xs text-notion-gray">Section A: Electrostatics</div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 font-mono text-lg font-medium bg-gray-100 px-3 py-1 rounded">
                        <Clock size={18} />
                        <span>02:45:12</span>
                    </div>
                    <button className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">
                        Submit Test
                    </button>
                </div>
            </header>

            <div className="flex gap-6">
                {/* Question Area */}
                <div className="flex-1">
                    <div className="bg-white border border-gray-200 rounded-xl p-8 min-h-[500px]">
                        <div className="flex justify-between items-start mb-6">
                            <span className="text-sm font-medium text-notion-gray">Question 5 of 30</span>
                            <button className="text-notion-gray hover:text-black transition-colors">
                                <Flag size={18} />
                            </button>
                        </div>

                        <div className="prose max-w-none mb-8">
                            <p className="text-lg font-medium leading-relaxed">
                                Two point charges +3µC and -3µC are placed 20 cm apart in a vacuum. What is the electric field at the midpoint of the line joining the two charges?
                            </p>
                        </div>

                        <div className="space-y-3">
                            <label className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group">
                                <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center group-hover:border-black">
                                    <div className="w-3 h-3 rounded-full bg-black opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <span className="font-medium">5.4 × 10⁶ N/C towards -3µC</span>
                            </label>
                            <label className="flex items-center gap-4 p-4 border-2 border-black bg-gray-50 rounded-lg cursor-pointer transition-colors">
                                <div className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center">
                                    <div className="w-3 h-3 rounded-full bg-black"></div>
                                </div>
                                <span className="font-medium">2.7 × 10⁶ N/C towards +3µC</span>
                            </label>
                            <label className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group">
                                <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center group-hover:border-black">
                                    <div className="w-3 h-3 rounded-full bg-black opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <span className="font-medium">Zero</span>
                            </label>
                            <label className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group">
                                <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center group-hover:border-black">
                                    <div className="w-3 h-3 rounded-full bg-black opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <span className="font-medium">5.4 × 10⁶ N/C towards +3µC</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-between mt-6">
                        <button className="flex items-center gap-2 px-4 py-2 text-notion-gray hover:text-black transition-colors">
                            <ChevronLeft size={20} /> Previous
                        </button>
                        <button className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors">
                            Next Question <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Question Palette */}
                <div className="w-64 hidden lg:block">
                    <div className="bg-white border border-gray-200 rounded-xl p-4 sticky top-24">
                        <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-notion-gray">Question Palette</h3>
                        <div className="grid grid-cols-5 gap-2">
                            {[1, 2, 3, 4].map(n => (
                                <div key={n} className="w-8 h-8 rounded bg-green-100 text-green-700 flex items-center justify-center text-sm font-medium cursor-pointer">
                                    {n}
                                </div>
                            ))}
                            <div className="w-8 h-8 rounded bg-black text-white flex items-center justify-center text-sm font-medium cursor-pointer">
                                5
                            </div>
                            {[6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(n => (
                                <div key={n} className="w-8 h-8 rounded bg-gray-100 text-notion-gray flex items-center justify-center text-sm font-medium hover:bg-gray-200 cursor-pointer">
                                    {n}
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 space-y-2">
                            <div className="flex items-center gap-2 text-xs text-notion-gray">
                                <div className="w-3 h-3 bg-green-100 rounded"></div> Answered
                            </div>
                            <div className="flex items-center gap-2 text-xs text-notion-gray">
                                <div className="w-3 h-3 bg-gray-100 rounded"></div> Not Visited
                            </div>
                            <div className="flex items-center gap-2 text-xs text-notion-gray">
                                <div className="w-3 h-3 bg-black rounded"></div> Current
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MockTestView;
