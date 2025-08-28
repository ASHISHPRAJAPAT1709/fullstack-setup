import React from "react";
import ReactDOM from "react-dom/client";
import { motion } from "framer-motion";

function App() {
  return (
    <article className="article">
      <header>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Cyabra Launches Deepfake Detection to Combat Sophisticated Media Manipulation
        </motion.h1>
        <p className="meta">July 16, 2025 — by Rotem Baruchin</p>
      </header>

      <motion.img
        src="deepfake-example.jpg"
        alt="Deepfake detection demonstration"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      />

      <section className="section">
        <h2>The Real Risk of Deepfakes</h2>
        <p>
          Deepfakes are AI-generated media that manipulate real people’s appearance, speech, or behavior,
          making them appear to say or do things they never did. Originally used for creative or entertainment
          purposes, deepfakes have evolved into potent disinformation tools. They’re deployed to distort public
          opinion, commit fraud, and spread harmful content. In 2025, the World Economic Forum flagged
          deepfakes as a major global threat—especially when paired with social engineering tactics. :contentReference[oaicite:3]{index=3}
        </p>
      </section>

      <section className="section">
        <h2>The Solution: Cyabra’s Deepfake Detection</h2>
        <p>
          Cyabra introduces a powerful new deepfake detection tool, built with two proprietary AI models:
          <strong>PixelProof</strong> for analyzing pixel-level manipulation in images via spatio-frequency
          analysis, and <strong>MotionProof</strong> for detecting unnatural movement or lip-sync patterns
          in video frames. The tool returns results within seconds and uses visual heatmaps to highlight
          manipulated areas. :contentReference[oaicite:4]{index=4}
        </p>
        <blockquote>
          “Our detection tool acts as a digital magnifying glass, revealing the invisible fingerprints of even
          the most convincing deepfakes.” — Dan Brahmy, CEO & Co-founder :contentReference[oaicite:5]{index=5}
        </blockquote>
      </section>

      <section className="section">
        <h2>Deepfakes: A Spark in the Wildfire of Disinformation</h2>
        <p>
          Deepfakes rarely appear in isolation—they’re often part of coordinated disinformation campaigns that
          include fake profiles, bot networks, and toxic narratives. Cyabra’s deepfake detector doesn’t just spot
          deceptive media—it integrates with its broader platform of authenticity analysis, narrative tracking,
          and 24/7 monitoring to give organizations real-time insight into evolving digital threats. :contentReference[oaicite:6]{index=6}
        </p>
      </section>

      <button className="cta">Request a Demo</button>
    </article>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
