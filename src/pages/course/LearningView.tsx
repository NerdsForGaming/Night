import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Play, SkipForward, MessageSquare, FileText, Send, X, Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const topics = [
  {
    id: 1,
    title: "Electric Current and Ohm's Law",
    unit: "Unit 2: Current Electricity",
    content: (
      <>
        <p className="mb-4">
          Electric current is the rate of flow of electric charge past a point or region. An electric current is said to exist when there is a net flow of electric charge through a region. In electric circuits this charge is often carried by moving electrons in a wire.
        </p>
        <h3 className="text-lg font-bold mb-2">Ohm's Law</h3>
        <p className="mb-4">
          Ohm's law states that the current through a conductor between two points is directly proportional to the voltage across the two points. Introducing the constant of proportionality, the resistance, one arrives at the usual mathematical equation that describes this relationship:
        </p>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 font-mono text-center my-6">
          I = V / R
        </div>
        <p>
          Where I is the current through the conductor in units of amperes, V is the voltage measured across the conductor in units of volts, and R is the resistance of the conductor in units of ohms.
        </p>
      </>
    )
  },
  {
    id: 2,
    title: "Drift Velocity",
    unit: "Unit 2: Current Electricity",
    content: (
      <>
        <p className="mb-4">
          Drift velocity is the average velocity attained by charged particles, such as electrons, in a material due to an electric field. In general, an electron in a conductor will propagate randomly at the Fermi velocity, resulting in an average velocity of zero. Applying an electric field adds to this random motion a small net flow in one direction; this is the drift.
        </p>
        <h3 className="text-lg font-bold mb-2">Formula</h3>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 font-mono text-center my-6">
          v_d = I / (nAe)
        </div>
        <p>
          Where I is the current, n is charge carrier density, A is cross-sectional area, and e is the charge on an electron.
        </p>
      </>
    )
  },
  {
    id: 3,
    title: "Resistivity",
    unit: "Unit 2: Current Electricity",
    content: (
      <>
        <p className="mb-4">
          Electrical resistivity (also called specific electrical resistance or volume resistivity) is a fundamental property of a material that measures how strongly it resists electric current. A low resistivity indicates a material that readily allows electric current.
        </p>
        <h3 className="text-lg font-bold mb-2">Relationship with Resistance</h3>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 font-mono text-center my-6">
          R = ρ (L / A)
        </div>
        <p>
          Where R is resistance, ρ is resistivity, L is length, and A is cross-sectional area.
        </p>
      </>
    )
  }
];

const LearningView = () => {
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showAiChat, setShowAiChat] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hi! I'm your Night AI tutor. Ask me anything about this topic!" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const currentTopic = topics[currentTopicIndex];

  useEffect(() => {
    if (showAiChat) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, showAiChat]);

  const handleComplete = () => {
    setIsAnimating(true);
    setTimeout(() => {
      if (currentTopicIndex < topics.length - 1) {
        setCurrentTopicIndex(prev => prev + 1);
        setIsAnimating(false);
      }
    }, 1500); // Animation duration
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');

    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: `That's a great question about ${currentTopic.title}! Here's a simplified explanation: ... (AI explanation placeholder)` }]);
    }, 1000);
  };

  return (
    <div className="max-w-5xl mx-auto relative min-h-screen pb-20">
      <Link to="/app/course/physics" className="flex items-center gap-2 text-sm text-notion-gray hover:text-black mb-6 transition-colors">
        <ChevronLeft size={16} /> Back to Physics
      </Link>

      {/* Animation Overlay */}
      {isAnimating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Check size={40} strokeWidth={3} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Lesson Completed!</h2>
            <p className="text-notion-gray">Moving to next topic...</p>
          </div>
        </div>
      )}

      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 transition-opacity duration-500 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
        {/* Main Content Area */}
        <div className="lg:col-span-2">
          <div className="aspect-video bg-black rounded-xl mb-6 flex items-center justify-center relative group cursor-pointer overflow-hidden">
            {/* Abstract Background for Video Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black"></div>
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform relative z-10">
              <Play size={32} fill="currentColor" />
            </div>
            <div className="absolute bottom-4 left-4 text-white z-10">
              <div className="text-sm font-medium opacity-80">{currentTopic.unit}</div>
              <h2 className="text-xl font-bold">{currentTopic.title}</h2>
            </div>
          </div>

          <div className="prose max-w-none">
            <h1 className="text-2xl font-bold mb-4">Key Concepts</h1>
            {currentTopic.content}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-notion-gray mb-4">Up Next</h3>
            <div className="space-y-3">
              {topics.map((topic, index) => (
                <div
                  key={topic.id}
                  className={`flex items-start gap-3 p-2 rounded-lg transition-colors ${index === currentTopicIndex ? 'bg-blue-50 ring-1 ring-blue-100' : 'hover:bg-gray-50 cursor-pointer'}`}
                  onClick={() => !isAnimating && setCurrentTopicIndex(index)}
                >
                  <div className={`mt-1 ${index === currentTopicIndex ? 'text-blue-600' : 'text-notion-gray'}`}>
                    {index === currentTopicIndex ? <Play size={16} fill="currentColor" /> : <Play size={16} />}
                  </div>
                  <div>
                    <div className={`text-sm font-medium ${index === currentTopicIndex ? 'text-blue-700' : 'text-black'}`}>{topic.title}</div>
                    <div className="text-xs text-notion-gray">10 mins</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-notion-gray mb-4">Resources</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2 text-sm p-2 hover:bg-gray-50 rounded-lg transition-colors text-left">
                <FileText size={16} className="text-notion-gray" />
                <span>Lecture Notes (PDF)</span>
              </button>
              <button
                onClick={() => setShowAiChat(true)}
                className="w-full flex items-center gap-2 text-sm p-2 hover:bg-purple-50 text-purple-700 rounded-lg transition-colors text-left group"
              >
                <Sparkles size={16} className="text-purple-500 group-hover:text-purple-700 transition-colors" />
                <span className="font-medium">Ask AI Tutor</span>
              </button>
            </div>
          </div>

          <button
            onClick={handleComplete}
            disabled={currentTopicIndex === topics.length - 1}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            {currentTopicIndex === topics.length - 1 ? 'Course Completed' : 'Complete & Continue'}
            {currentTopicIndex !== topics.length - 1 && <SkipForward size={16} />}
          </button>
        </div>
      </div>

      {/* AI Tutor Widget */}
      <div className={`fixed bottom-6 right-6 z-40 flex flex-col items-end transition-all duration-300 ${showAiChat ? 'translate-y-0' : 'translate-y-0'}`}>
        {showAiChat && (
          <div className="bg-white border border-gray-200 shadow-xl rounded-2xl w-80 h-96 mb-4 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles size={18} />
                <span className="font-medium">Night AI Tutor</span>
              </div>
              <button onClick={() => setShowAiChat(false)} className="hover:bg-white/20 p-1 rounded transition-colors">
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${msg.role === 'user' ? 'bg-black text-white rounded-br-none' : 'bg-white border border-gray-200 text-black rounded-bl-none shadow-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-gray-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 rounded-full px-4 py-2 text-sm transition-all"
              />
              <button type="submit" className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50" disabled={!inputValue.trim()}>
                <Send size={16} />
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setShowAiChat(!showAiChat)}
          className={`h-14 w-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 ${showAiChat ? 'bg-gray-200 text-gray-600 rotate-90' : 'bg-black text-white'}`}
        >
          {showAiChat ? <X size={24} /> : <MessageSquare size={24} />}
        </button>
      </div>
    </div>
  );
};

export default LearningView;
