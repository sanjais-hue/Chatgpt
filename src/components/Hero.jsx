import React from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import ConveyorScene from "./ConveyorScene.jsx";

const Hero = () => {
  return (
    <section className="hero">
      <Canvas className="hero-canvas" camera={{ position: [0, 2.5, 8], fov: 50 }}>
        <color attach="background" args={["#070b1a"]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[8, 8, 5]} intensity={1.3} color="#9bd6ff" />
        <pointLight position={[-6, 5, -2]} intensity={1.2} color="#ff9d4a" />
        <Environment preset="city" />
        <ConveyorScene />
      </Canvas>
      <div className="hero-overlay">
        <div className="hero-badge">Future-Ready Airport Systems</div>
        <h1>
          VIVIFY
          <span>TECHNOCRATS</span>
        </h1>
        <p>
          Build immersive digital infrastructure with intelligent automation,
          security, and enterprise-grade systems engineered for precision.
        </p>
        <div className="hero-actions">
          <button className="primary">Explore Solutions</button>
          <button className="ghost">Request Consultation</button>
        </div>
        <div className="hero-stats">
          <div>
            <h3>3D Driven</h3>
            <p>Interactive product experiences</p>
          </div>
          <div>
            <h3>24/7</h3>
            <p>Always-on system monitoring</p>
          </div>
          <div>
            <h3>360°</h3>
            <p>Unified security integration</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
