import { useState } from 'react';
import artLoveGif from '../assets/Art Love GIF by Cosytales.gif';
import animeValGif from '../assets/anime-valentines-day.gif';
import beMineGif from '../assets/be-mine-valentine.gif';
import feedingGif from '../assets/feeding-anime-cute.gif';
import tltnImg from '../assets/TLTN.jpg';

const Sunflower = () => {
    const [showVideo, setShowVideo] = useState(false);

    return (
        <div className="sunflower-container">
            <h1 className="success-message">ANh cũng yêu em nhiều, valentine vui vẻ nhé ❤️</h1>

            <div className="romantic-photo-container">
                <img
                    src={tltnImg}
                    alt="Us"
                    className="romantic-photo"
                />
            </div>

            {/* Display GIFs around the flower - Sequenced */}
            <img
                src={artLoveGif}
                alt="Love Art"
                className="gif-decoration"
                style={{
                    top: '20%',
                    left: '10%',
                    animation: 'fadeIn 1s ease-out 4s forwards, floatGif 3s ease-in-out infinite 4s'
                }}
            />
            <img
                src={animeValGif}
                alt="Anime Valentine"
                className="gif-decoration"
                style={{
                    bottom: '20%',
                    right: '10%',
                    animation: 'fadeIn 1s ease-out 5s forwards, floatGif 3s ease-in-out infinite 5s'
                }}
            />
            <img
                src={beMineGif}
                alt="Be Mine"
                className="gif-decoration"
                style={{
                    top: '20%',
                    right: '10%',
                    animation: 'fadeIn 1s ease-out 6s forwards, floatGif 3s ease-in-out infinite 6s'
                }}
            />
            <img
                src={feedingGif}
                alt="Feeding Cute"
                className="gif-decoration"
                style={{
                    bottom: '20%',
                    left: '10%',
                    animation: 'fadeIn 1s ease-out 7s forwards, floatGif 3s ease-in-out infinite 7s'
                }}
            />

            {/* Gift Button */}
            <button
                className="gift-button"
                onClick={() => setShowVideo(true)}
            >
                Nhận quà Valentine 🎁
            </button>


            {/* Video Modal */}
            {showVideo && (
                <div className="video-modal-overlay" onClick={() => setShowVideo(false)}>
                    <div className="video-modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-modal" onClick={() => setShowVideo(false)}>×</button>
                        <iframe
                            src="https://drive.google.com/file/d/1etQn0_2zm9uD_bksF_OTi3uKR-YZZiVz/preview"
                            width="640"
                            height="480"
                            allow="autoplay"
                            style={{ border: 'none', borderRadius: '10px', maxWidth: '100%', maxHeight: '80vh' }}
                        ></iframe>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Sunflower;
