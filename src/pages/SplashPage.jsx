import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Headphones, Volume2 } from 'lucide-react';
import './SplashPage.css';

export default function SplashPage() {
  const navigate = useNavigate();

  return (
    <div className="phone-frame">
      <div className="page-content splash-page">
        {/* Animated Sound Icon */}
        <motion.div
          className="splash-icon"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
        >
          <div className="icon-circle">
            <Headphones size={36} color="white" strokeWidth={2} />
          </div>
          {/* Sound waves */}
          <motion.div
            className="sound-wave wave-1"
            animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="sound-wave wave-2"
            animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="splash-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Noise Headphones
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="splash-tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Hear with style, vibe with the music.
          <br />
          Best sound quality guaranteed.
        </motion.p>

        {/* Hero Image */}
        <motion.div
          className="splash-hero"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
        >
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=600&fit=crop"
            alt="Premium Headphones"
          />
          <div className="hero-overlay" />

          {/* Floating price tags */}
          <motion.div
            className="floating-tag tag-left"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Volume2 size={14} />
            <span>40dB ANC</span>
          </motion.div>

          <motion.div
            className="floating-tag tag-right"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <span>Hi-Res</span>
          </motion.div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="splash-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <button className="btn-primary splash-btn" onClick={() => navigate('/home')}>
            Start Shopping
          </button>
        </motion.div>
      </div>
    </div>
  );
}
