"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  type: "ember" | "spark" | "glow"
}

export function FireParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const newParticles: Particle[] = []
    
    // Regular embers spread across the page (more concentrated at bottom)
    for (let i = 0; i < 40; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: 60 + Math.random() * 40, // Bottom 40% of page
        size: Math.random() * 4 + 2,
        duration: Math.random() * 4 + 3,
        delay: Math.random() * 5,
        type: "ember",
      })
    }
    
    // Intense sparks concentrated around vendor cards area (bottom section)
    for (let i = 40; i < 80; i++) {
      newParticles.push({
        id: i,
        x: 10 + Math.random() * 80, // Center 80% of width
        y: 70 + Math.random() * 30, // Very bottom
        size: Math.random() * 3 + 1,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 4,
        type: "spark",
      })
    }
    
    // Large ambient glows
    for (let i = 80; i < 95; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: 50 + Math.random() * 50,
        size: Math.random() * 20 + 10,
        duration: Math.random() * 6 + 4,
        delay: Math.random() * 8,
        type: "glow",
      })
    }
    
    setParticles(newParticles)
  }, [])

  const getParticleStyle = (particle: Particle) => {
    const baseStyle = {
      left: `${particle.x}%`,
      top: `${particle.y}%`,
      width: `${particle.size}px`,
      height: `${particle.size}px`,
      animationDuration: `${particle.duration}s`,
      animationDelay: `${particle.delay}s`,
    }

    switch (particle.type) {
      case "ember":
        return {
          ...baseStyle,
          background: `radial-gradient(circle, #FFD700 0%, #FF6B00 50%, transparent 100%)`,
          boxShadow: `0 0 ${particle.size * 2}px #FFD700, 0 0 ${particle.size * 4}px #FF6B00`,
          opacity: 0.7,
        }
      case "spark":
        return {
          ...baseStyle,
          background: `radial-gradient(circle, #FFFFFF 0%, #FFD700 30%, #FF4500 70%, transparent 100%)`,
          boxShadow: `0 0 ${particle.size * 3}px #FFD700, 0 0 ${particle.size * 6}px #FF6B00, 0 0 ${particle.size * 8}px #FF4500`,
          opacity: 0.9,
        }
      case "glow":
        return {
          ...baseStyle,
          background: `radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, rgba(255, 107, 0, 0.1) 50%, transparent 100%)`,
          boxShadow: `0 0 ${particle.size * 4}px rgba(255, 215, 0, 0.3)`,
          opacity: 0.4,
          filter: "blur(2px)",
        }
      default:
        return baseStyle
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-float-up"
          style={getParticleStyle(particle)}
        />
      ))}
    </div>
  )
}
