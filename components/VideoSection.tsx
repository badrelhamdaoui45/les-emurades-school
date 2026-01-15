import React from 'react';

const VIDEOS = [
    'https://drive.google.com/file/d/1jpN-TLhvuxUQHIBvFFwa3pTproJBWAAw/preview',
    'https://drive.google.com/file/d/1hFdEAiN9qJx6K78qZtkFy4j-Ef67RpYL/preview',
    'https://drive.google.com/file/d/1qhoLRLRfwCOMZg7hk2c7yPWXjDGBzHi2/preview',
    'https://drive.google.com/file/d/1HC_HEY6fDSeNadPPhRS0SKZPENINxq8f/preview'
];

const VideoSection: React.FC = () => {
    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-[#00AEEF] font-bold uppercase tracking-widest mb-4">Vie Scolaire</h2>
                    <h3 className="text-4xl md:text-5xl font-kids font-bold text-gray-900 mb-6">
                        Découvrez l'école en images
                    </h3>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Plongez dans l'ambiance de l'Ecole Les Emeraudes à travers nos moments forts.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {VIDEOS.map((url, index) => (
                        <div
                            key={index}
                            className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform transition-transform hover:scale-[1.02] duration-300"
                        >
                            <iframe
                                src={url}
                                className="absolute inset-0 w-full h-full"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                            ></iframe>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default VideoSection;
