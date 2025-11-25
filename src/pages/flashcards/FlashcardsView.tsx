import { useState } from 'react';
import { RotateCw, ThumbsUp, ThumbsDown, Clock, ChevronRight, ChevronLeft } from 'lucide-react';

const flashcardsData = [
    { id: 1, q: "Electric Field due to point charge", a: "E = kQ / r²", note: "k is Coulomb's constant" },
    { id: 2, q: "Ohm's Law", a: "V = I R", note: "V=Voltage, I=Current, R=Resistance" },
    { id: 3, q: "Kirchhoff's Current Law (KCL)", a: "Σ I_in = Σ I_out", note: "Conservation of charge" },
    { id: 4, q: "Capacitance Formula", a: "C = Q / V", note: "Measured in Farads (F)" },
    { id: 5, q: "Electric Power", a: "P = V I", note: "Also P = I²R or P = V²/R" },
    { id: 6, q: "Resistors in Series", a: "R_eq = R₁ + R₂ + ...", note: "Resistance increases" },
    { id: 7, q: "Resistors in Parallel", a: "1/R_eq = 1/R₁ + 1/R₂ + ...", note: "Resistance decreases" },
    { id: 8, q: "Force on moving charge", a: "F = qvB sin(θ)", note: "Lorentz Force (magnetic part)" },
    { id: 9, q: "Magnetic Flux", a: "Φ = B A cos(θ)", note: "Measured in Weber (Wb)" },
    { id: 10, q: "Faraday's Law", a: "ε = -dΦ / dt", note: "Induced EMF opposes change" },
    { id: 11, q: "Lens Maker's Formula", a: "1/f = (n-1)(1/R₁ - 1/R₂)", note: "For thin lenses" },
    { id: 12, q: "Snell's Law", a: "n₁ sin(i) = n₂ sin(r)", note: "Law of refraction" },
    { id: 13, q: "Photon Energy", a: "E = h f", note: "h is Planck's constant" },
    { id: 14, q: "De Broglie Wavelength", a: "λ = h / p", note: "Wave-particle duality" },
    { id: 15, q: "Radioactive Decay", a: "N = N₀ e^(-λt)", note: "Exponential decay" },
    { id: 16, q: "Mass-Energy Equivalence", a: "E = m c²", note: "Einstein's famous equation" },
    { id: 17, q: "Coulomb's Law", a: "F = k q₁q₂ / r²", note: "Force between charges" },
    { id: 18, q: "Electric Potential Energy", a: "U = k q₁q₂ / r", note: "Scalar quantity" },
    { id: 19, q: "Drift Velocity", a: "v_d = I / (n A e)", note: "Average electron velocity" },
    { id: 20, q: "Biot-Savart Law", a: "dB = (μ₀ I dl sinθ) / 4πr²", note: "Magnetic field due to current element" }
];

const FlashcardsView = () => {
    const [isFlipped, setIsFlipped] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentCard = flashcardsData[currentIndex];

    const handleNext = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % flashcardsData.length);
        }, 200);
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + flashcardsData.length) % flashcardsData.length);
        }, 200);
    };

    return (
        <div className="max-w-2xl mx-auto h-[calc(100vh-140px)] flex flex-col">
            <header className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Physics Review</h1>
                    <p className="text-notion-gray text-sm">{currentIndex + 1} of {flashcardsData.length} cards</p>
                </div>
                <div className="flex items-center gap-2 text-sm bg-gray-100 px-3 py-1 rounded-full">
                    <Clock size={14} />
                    <span>15 mins left</span>
                </div>
            </header>

            {/* Card Area */}
            <div className="flex-1 flex flex-col relative group" style={{ perspective: '1000px' }}>
                <div
                    className="relative w-full flex-1 transition-all duration-500 cursor-pointer"
                    style={{
                        transformStyle: 'preserve-3d',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                    }}
                    onClick={() => setIsFlipped(!isFlipped)}
                >
                    {/* Front */}
                    <div
                        className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center bg-white border border-gray-200 rounded-2xl shadow-sm"
                        style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                    >
                        <span className="text-xs font-medium text-notion-gray uppercase tracking-wider mb-4">Question</span>
                        <h2 className="text-3xl font-medium leading-relaxed">
                            {currentCard.q}
                        </h2>
                        <p className="mt-8 text-sm text-notion-gray">(Click to flip)</p>
                    </div>

                    {/* Back */}
                    <div
                        className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center bg-blue-50 border border-blue-100 rounded-2xl shadow-sm"
                        style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)'
                        }}
                    >
                        <span className="text-xs font-medium text-blue-600 uppercase tracking-wider mb-4">Answer</span>
                        <div className="text-3xl font-medium leading-relaxed font-mono bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
                            {currentCard.a}
                        </div>
                        <p className="mt-6 text-lg text-notion-black/80">
                            {currentCard.note}
                        </p>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
                <button
                    onClick={handlePrev}
                    className="p-4 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>

                <button
                    onClick={handleNext}
                    className="flex flex-col items-center gap-1 p-4 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors w-24 border border-transparent hover:border-red-100"
                >
                    <ThumbsDown size={24} />
                    <span className="text-xs font-medium">Hard</span>
                </button>
                <button
                    onClick={handleNext}
                    className="flex flex-col items-center gap-1 p-4 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-colors w-24 border border-transparent hover:border-blue-100"
                >
                    <RotateCw size={24} />
                    <span className="text-xs font-medium">Again</span>
                </button>
                <button
                    onClick={handleNext}
                    className="flex flex-col items-center gap-1 p-4 rounded-xl hover:bg-green-50 hover:text-green-600 transition-colors w-24 border border-transparent hover:border-green-100"
                >
                    <ThumbsUp size={24} />
                    <span className="text-xs font-medium">Easy</span>
                </button>

                <button
                    onClick={handleNext}
                    className="p-4 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <ChevronRight size={24} />
                </button>
            </div>
        </div>
    );
};

export default FlashcardsView;
