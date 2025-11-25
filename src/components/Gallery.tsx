import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface GalleryImage {
    src: string;
    alt: string;
    category?: string;
}

const images: GalleryImage[] = [
    { src: '/images/photo-1.jpg', alt: 'A detailed black-and-gray full sleeve tattoo on a person\'s arm featuring a dramatic depiction of a bearded mythological figure at the upper arm, surrounded by swirling clouds and lightning. Below, the forearm shows a realistic portrait of a woman with closed eyes, framed by geometric shapes and leaves.', category: 'Mythological / Realism Sleeve' },
    { src: '/images/photo-2.jpg', alt: 'A full arm tattoo sleeve showing two realistic faces near the shoulder — one adult and one child — with cracked-stone effects. Below them is a large rose, and the lower forearm features skull imagery and multiple theatrical masks expressing different emotions.', category: 'Emotional Symbolism Sleeve' },
    { src: '/images/photo-3.jpg', alt: 'A forearm tattoo featuring a detailed black-and-gray raven perched on a branch, with feathers and abstract rune-like symbols incorporated into the background.', category: 'Raven / Nordic Symbolism' },
    { src: '/images/photo-4.jpg', alt: 'A full sleeve tattoo showing a woman wearing a feathered headdress with a raven resting above her head. Her face is detailed with realism and light scar-like markings. The lower arm features another raven and interwoven rune-like symbols.', category: 'Norse / Warrior Realism Sleeve' },
    { src: '/images/photo-5.jpg', alt: 'A forearm tattoo depicting a realistic portrait of a man with a crown of thorns, shown in intense expression. Beneath the portrait is another muscular male figure reaching upward, surrounded by sharp geometric shapes.', category: 'Religious Realism / Surrealism' },
    { src: '/images/photo-6.jpg', alt: 'A tattoo of realistic roses on someone\'s hip, with a ribbon wrapped around the flowers bearing the name "Desiree." Soft smoke-like shading surrounds the composition.', category: 'Floral / Dedication Piece' },
    { src: '/images/photo-7.jpg', alt: 'A tattoo of a person holding a theatrical comedy mask. Behind the mask, their real face shows a sad expression with teary eyes. Smoke-like shapes and shading frame the scene.', category: 'Drama Masks / Emotional Realism' },
    { src: '/images/photo-8.jpg', alt: 'A lower-leg tattoo featuring a lighthouse surrounded by stormy waves and dramatic sky lighting, rendered in black and gray realism.', category: 'Lighthouse / Landscape Realism' },
    { src: '/images/photo-9.jpg', alt: 'A black-and-gray upper-arm tattoo featuring a realistic portrait of a woman with straight bangs, dark eye makeup, and small cross-shaped marks beneath her eyes. Below her, the design transitions into a skeletal form with a detailed skull and ribcage emerging through soft shading and smooth gradients.', category: 'Dark Realism / Portrait & Skull Composition' },
];

const Gallery: React.FC = () => {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const openModal = (index: number): void => {
        setSelectedIndex(index);
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closeModal = (): void => {
        setSelectedIndex(null);
        document.body.style.overflow = 'unset';
    };

    const goToPrevious = (): void => {
        if (selectedIndex !== null) {
            setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1);
        }
    };

    const goToNext = (): void => {
        if (selectedIndex !== null) {
            setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1);
        }
    };

    // Keyboard navigation
    useEffect(() => {
        if (selectedIndex === null) return;

        const handleKeyDown = (e: KeyboardEvent): void => {
            if (e.key === 'Escape') {
                closeModal();
            } else if (e.key === 'ArrowLeft') {
                goToPrevious();
            } else if (e.key === 'ArrowRight') {
                goToNext();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedIndex, closeModal, goToPrevious, goToNext]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const currentImage = selectedIndex !== null ? images[selectedIndex] : null;

    return (
        <section id="portfolio" className="py-24 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">SELECTED WORK</h2>
                    <div className="w-20 h-1 bg-accent-500 mx-auto"></div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((img, index) => (
                        <div
                            key={`${img.src}-${index}`}
                            onClick={() => openModal(index)}
                            className="group relative aspect-square overflow-hidden bg-zinc-900 cursor-pointer"
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                {img.category && (
                                    <span className="text-accent-500 text-xs uppercase tracking-wider font-bold mb-1">
                                        {img.category}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Full-Size Image Modal */}
                {selectedIndex !== null && currentImage && (
                    <div
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                        onClick={closeModal}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 text-white hover:text-accent-500 transition-colors z-10 p-2"
                            aria-label="Close"
                        >
                            <X size={32} />
                        </button>

                        {/* Previous Button */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToPrevious();
                            }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-accent-500 transition-colors z-10 p-3 bg-black/50 hover:bg-black/70 rounded-full"
                            aria-label="Previous image"
                        >
                            <ChevronLeft size={32} />
                        </button>

                        {/* Next Button */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToNext();
                            }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-accent-500 transition-colors z-10 p-3 bg-black/50 hover:bg-black/70 rounded-full"
                            aria-label="Next image"
                        >
                            <ChevronRight size={32} />
                        </button>

                        {/* Image Container */}
                        <div
                            className="relative max-w-7xl max-h-[90vh] w-full h-full flex flex-col items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={currentImage.src}
                                alt={currentImage.alt}
                                className="max-w-full max-h-[85vh] object-contain"
                            />

                            {/* Image Info */}
                            <div className="mt-4 text-center max-w-2xl">
                                {currentImage.category && (
                                    <p className="text-accent-500 text-sm uppercase tracking-wider font-bold mb-2">
                                        {currentImage.category}
                                    </p>
                                )}
                                <p className="text-white text-sm md:text-base opacity-80">
                                    {currentImage.alt}
                                </p>
                                <p className="text-zinc-500 text-xs mt-2">
                                    {selectedIndex + 1} / {images.length}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="text-center mt-12">
                    <a
                        href="https://instagram.com/elalphatatts"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm uppercase tracking-widest border-b border-zinc-600 pb-1 text-zinc-400 hover:text-accent-500 hover:border-accent-500 transition-colors"
                    >
                        View More on Instagram
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
