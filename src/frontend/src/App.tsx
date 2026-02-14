import { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';

function App() {
    const [accepted, setAccepted] = useState(false);
    const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
    const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});
    const noButtonRef = useRef<HTMLButtonElement>(null);

    const handleYesClick = () => {
        setAccepted(true);
    };

    const moveNoButton = () => {
        // Use visualViewport for iOS Safari if available, fallback to window
        const vw = window.visualViewport?.width || window.innerWidth;
        const vh = window.visualViewport?.height || window.innerHeight;
        
        // Get button dimensions
        const buttonWidth = noButtonRef.current?.offsetWidth || 150;
        const buttonHeight = noButtonRef.current?.offsetHeight || 70;
        
        // Account for safe area insets on iOS
        const safeAreaTop = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sat') || '0');
        const safeAreaBottom = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sab') || '0');
        const safeAreaLeft = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sal') || '0');
        const safeAreaRight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sar') || '0');
        
        // Calculate safe bounds with padding
        const padding = 20;
        const minX = safeAreaLeft + padding;
        const maxX = vw - buttonWidth - safeAreaRight - padding;
        const minY = safeAreaTop + padding;
        const maxY = vh - buttonHeight - safeAreaBottom - padding;
        
        // Generate random position within safe bounds
        const newX = Math.max(minX, Math.min(maxX, minX + Math.random() * (maxX - minX)));
        const newY = Math.max(minY, Math.min(maxY, minY + Math.random() * (maxY - minY)));
        
        setNoButtonPosition({ x: newX, y: newY });
        setNoButtonStyle({
            position: 'fixed',
            left: `${newX}px`,
            top: `${newY}px`,
            transition: 'none',
            zIndex: 30
        });
    };

    const handleNoInteraction = (e: React.TouchEvent | React.PointerEvent | React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        moveNoButton();
    };

    // Update safe area inset CSS variables on mount and resize
    useEffect(() => {
        const updateSafeAreaInsets = () => {
            const root = document.documentElement;
            root.style.setProperty('--sat', getComputedStyle(root).getPropertyValue('padding-top') || '0px');
            root.style.setProperty('--sab', getComputedStyle(root).getPropertyValue('padding-bottom') || '0px');
            root.style.setProperty('--sal', getComputedStyle(root).getPropertyValue('padding-left') || '0px');
            root.style.setProperty('--sar', getComputedStyle(root).getPropertyValue('padding-right') || '0px');
        };

        updateSafeAreaInsets();
        window.addEventListener('resize', updateSafeAreaInsets);
        window.visualViewport?.addEventListener('resize', updateSafeAreaInsets);

        return () => {
            window.removeEventListener('resize', updateSafeAreaInsets);
            window.visualViewport?.removeEventListener('resize', updateSafeAreaInsets);
        };
    }, []);

    if (accepted) {
        return (
            <div className="ios-full-height flex flex-col bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent safe-area-inset overflow-y-auto">
                <div className="flex-1 flex flex-col items-center justify-center p-6 pb-24">
                    <div className="text-center space-y-8 animate-fade-in max-w-2xl w-full">
                        <div className="space-y-4">
                            <div className="flex justify-center gap-3">
                                <Heart className="w-12 h-12 text-romantic-deep fill-romantic-deep animate-pulse" />
                                <Heart className="w-12 h-12 text-romantic-deep fill-romantic-deep animate-pulse delay-100" />
                                <Heart className="w-12 h-12 text-romantic-deep fill-romantic-deep animate-pulse delay-200" />
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold text-romantic-deep font-script">
                                Good choice
                            </h1>
                        </div>
                        
                        <div className="max-w-2xl mx-auto">
                            <img 
                                src="/assets/generated/valentine-meme-good-choice.dim_1200x1200.png" 
                                alt="Good choice meme"
                                className="w-full h-auto rounded-3xl shadow-2xl border-4 border-white"
                            />
                        </div>

                        <div className="space-y-3 pt-4">
                            <p className="text-3xl md:text-4xl font-bold text-romantic-deep font-script">
                                I love you
                            </p>
                            <p className="text-2xl md:text-3xl font-semibold text-romantic-deep/90 font-script">
                                Sorry for wishing you late
                            </p>
                        </div>

                        <div className="flex justify-center gap-2 pt-4">
                            <Heart className="w-6 h-6 text-romantic-deep fill-romantic-deep animate-bounce" />
                            <Heart className="w-6 h-6 text-romantic-deep fill-romantic-deep animate-bounce delay-75" />
                            <Heart className="w-6 h-6 text-romantic-deep fill-romantic-deep animate-bounce delay-150" />
                        </div>
                    </div>
                </div>

                <footer className="mt-auto py-6 text-center text-sm text-romantic-deep/70 safe-area-bottom">
                    <p>
                        © {new Date().getFullYear()} · Built with <Heart className="inline w-4 h-4 fill-romantic-deep text-romantic-deep" /> using{' '}
                        <a 
                            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'valentine-app')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-romantic-deep transition-colors"
                        >
                            caffeine.ai
                        </a>
                    </p>
                </footer>
            </div>
        );
    }

    return (
        <div className="ios-full-height flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-6 overflow-hidden safe-area-inset">
            <div className="text-center space-y-12 max-w-2xl mx-auto relative z-10">
                <div className="space-y-6">
                    <div className="flex justify-center">
                        <Heart className="w-20 h-20 text-romantic-deep fill-romantic-deep animate-heartbeat" />
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-bold text-romantic-deep leading-tight font-script">
                        Will you be my Valentine?
                    </h1>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative min-h-[120px]">
                    <button
                        onClick={handleYesClick}
                        className="px-12 py-6 text-2xl md:text-3xl font-bold text-white bg-romantic-deep rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 active:scale-95 touch-action-manipulation select-none z-20"
                    >
                        Yes! 💕
                    </button>

                    <button
                        ref={noButtonRef}
                        onTouchStart={handleNoInteraction}
                        onPointerEnter={handleNoInteraction}
                        onPointerDown={handleNoInteraction}
                        onMouseEnter={handleNoInteraction}
                        style={noButtonStyle}
                        className="px-12 py-6 text-2xl md:text-3xl font-bold text-romantic-deep bg-white/80 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 touch-action-manipulation select-none cursor-pointer"
                    >
                        No
                    </button>
                </div>

                <div className="flex justify-center gap-3 pt-8">
                    {[...Array(5)].map((_, i) => (
                        <Heart 
                            key={i}
                            className="w-5 h-5 text-romantic-deep/40 fill-romantic-deep/40 animate-float"
                            style={{ animationDelay: `${i * 0.2}s` }}
                        />
                    ))}
                </div>
            </div>

            {/* Floating hearts background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <Heart
                        key={i}
                        className="absolute text-romantic-deep/10 fill-romantic-deep/10 animate-float-slow"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            width: `${20 + Math.random() * 40}px`,
                            height: `${20 + Math.random() * 40}px`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${10 + Math.random() * 10}s`
                        }}
                    />
                ))}
            </div>

            {/* Recipient name positioned above footer */}
            <div className="absolute recipient-name-position text-center z-10">
                <p className="text-3xl md:text-4xl font-bold text-romantic-deep font-script">
                    Areeba Moni
                </p>
            </div>

            <footer className="absolute bottom-6 text-center text-sm text-romantic-deep/70 z-10 safe-area-bottom">
                <p>
                    © {new Date().getFullYear()} · Built with <Heart className="inline w-4 h-4 fill-romantic-deep text-romantic-deep" /> using{' '}
                    <a 
                        href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'valentine-app')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-romantic-deep transition-colors"
                    >
                        caffeine.ai
                    </a>
                </p>
            </footer>
        </div>
    );
}

export default App;
