const { useState, useRef, useEffect } = React;

const LoveLetter = () => {
    return (
        <div className="success-message">
            <img
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbW5lenZyZHI5OXM2eW95b3h4b2J6YjlxOG15bXpweXF6bThuM3ZibCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWRfZ3QmY3Q9Zw/26BRv0ThflsHCqDrG/giphy.gif"
                alt="Cute Bear"
                className="cute-gif"
            />
            <h1>Yay! I knew it! ❤️</h1>
            <p>
                Tanvi, having you in my life makes everything brighter.
                I promise to make you smile, support you, and treasure you every single day.
                Thank you for being my Valentine!
            </p>
        </div>
    );
};

const ValentineApp = () => {
    const [yesClicked, setYesClicked] = useState(false);
    const [noCount, setNoCount] = useState(0);
    const [noPosition, setNoPosition] = useState({});
    const containerRef = useRef(null);

    const noTexts = [
        "No",
        "Really?",
        "Are you sure?",
        "But I love you!",
        "Think again!",
        "Last chance!",
        "Okay, fine...",
        "Just kidding, say YES!",
        "You're breaking my heart 💔",
        "I'm gonna cry..."
    ];

    const getNoText = () => {
        return noTexts[Math.min(noCount, noTexts.length - 1)];
    };

    const handleNoHover = (e) => {
        // Move the button to a random position within the window
        // But try to keep it somewhat near the center to avoid it getting lost off-screen too easily
        // Or simply stick to window bounds.

        const x = Math.random() * (window.innerWidth - 100); // 100 is approx button width
        const y = Math.random() * (window.innerHeight - 50); // 50 is approx button height

        setNoPosition({
            position: 'fixed',
            left: `${x}px`,
            top: `${y}px`
        });

    };

    const handleNoClick = (e) => {
        e.preventDefault();
        setNoCount(noCount + 1);
        handleNoHover(e); // Move it immediately on click too
    };

    const handleYesClick = () => {
        setYesClicked(true);
    };

    return (
        <div className="container" ref={containerRef}>
            {!yesClicked ? (
                <>
                    <h1>Will you be my Valentine? 🌹</h1>
                    <p>Tanvi, you mean the world to me.</p>
                    <div className="button-group">
                        <button
                            className="btn-yes"
                            onClick={handleYesClick}
                            style={{ fontSize: `${1.2 + (noCount * 0.1)}rem` }} // Grow the Yes button slightly
                        >
                            Yes!
                        </button>
                        <button
                            className="btn-no"
                            style={noPosition.position ? noPosition : {}}
                            onMouseEnter={handleNoHover}
                            onClick={handleNoClick}
                        >
                            {getNoText()}
                        </button>
                    </div>
                </>
            ) : (
                <LoveLetter />
            )}
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ValentineApp />);
