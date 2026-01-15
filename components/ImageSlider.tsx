import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import img1 from '../images/slide-images/1.jpg';
import img2 from '../images/slide-images/2.jpg';
import img3 from '../images/slide-images/3.png';
import img4 from '../images/slide-images/4.jpg';
import img5 from '../images/slide-images/5.png';
import img6 from '../images/slide-images/6.png';
import img7 from '../images/slide-images/COURAGE-LIONS-DESIGN.png';
import img8 from '../images/slide-images/Ecole les émeraudes banner1.png';
import img9 from '../images/slide-images/IMG_8045(1).jpg';
import img10 from '../images/slide-images/IMG_8046.jpg';
import img11 from '../images/slide-images/IMG_8047(1).jpg';
import img12 from '../images/slide-images/IMG_9039.jpg';

const IMAGES = [
    img1, img2, img3, img4, img5, img6,
    img7, img8, img9, img10, img11, img12
];

const ImageSlider: React.FC = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const { current } = scrollContainerRef;
            const scrollAmount = 600; // Adjust scroll amount per click
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section className="py-12 bg-white relative group">
            <div className="max-w-[1920px] mx-auto px-4 relative">

                {/* Scroll Buttons */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-8 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm p-4 rounded-full shadow-xl hover:bg-white hover:scale-110 transition-all text-gray-800 border border-gray-100 hidden md:block"
                    aria-label="Scroll left"
                >
                    <ChevronLeft size={32} />
                </button>

                <button
                    onClick={() => scroll('right')}
                    className="absolute right-8 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm p-4 rounded-full shadow-xl hover:bg-white hover:scale-110 transition-all text-gray-800 border border-gray-100 hidden md:block"
                    aria-label="Scroll right"
                >
                    <ChevronRight size={32} />
                </button>

                {/* Scrollable Container */}
                <div
                    ref={scrollContainerRef}
                    className="flex overflow-x-auto gap-8 pb-8 hide-scrollbar scroll-smooth px-4"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {IMAGES.map((img, index) => (
                        <div
                            key={index}
                            className="h-96 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg transform hover:scale-[1.02] transition-transform duration-300"
                        >
                            <img
                                src={img}
                                alt={`Gallery image ${index + 1}`}
                                className="h-full w-auto object-contain bg-white border border-gray-100 rounded-2xl"
                                draggable={false}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </section>
    );
};

export default ImageSlider;
