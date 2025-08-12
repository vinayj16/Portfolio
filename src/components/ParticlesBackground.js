import React, { useMemo, useCallback, useEffect, useState } from 'react';
import { loadSlim } from 'tsparticles-slim';
import Particles from '@tsparticles/react';
import { useTheme } from '@mui/material/styles';

const ParticlesBackground = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [mounted, setMounted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (event) => {
      setMousePosition({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particleOptions = useMemo(() => ({
    fpsLimit: 120,
    fullScreen: {
      enable: true,
      zIndex: -1
    },
    particles: {
      number: {
        value: isDark ? 200 : 100,
        density: {
          enable: true,
          value_area: isDark ? 1200 : 1800
        }
      },
      color: {
        value: isDark 
          ? ["#3a86ff", "#8338ec", "#ff6bd6", "#7ae582", "#8ac6ff", "#ff9e00"]
          : ["#3a86ff", "#8338ec", "#ff006e", "#ffbe0b", "#fb5607", "#06d6a0"],
        animation: {
          enable: true,
          speed: 30,
          sync: false
        }
      },
      shape: {
        type: ["circle", "triangle", "star", "polygon", "character", "image"],
        character: [
          { value: "\u2665", font: "Verdana", style: "", weight: 400 },
          { value: "\u2605", font: "Verdana", style: "", weight: 700 }
        ],
        polygon: { nb_sides: 6 },
        star: { nb_sides: 5 },
        image: [
          { src: "https://particles.js.org/images/cyan.png", width: 20, height: 20 },
          { src: "https://particles.js.org/images/blue.png", width: 20, height: 20 }
        ]
      },
      opacity: {
        value: isDark ? 0.9 : 0.6,
        random: true,
        animation: {
          enable: true,
          speed: 1.5,
          minimumValue: 0.1,
          sync: false
        }
      },
      size: {
        value: { min: 1, max: isDark ? 8 : 6 },
        random: {
          enable: true,
          minimumValue: 0.5
        },
        animation: {
          enable: true,
          speed: 3,
          minimumValue: 0.1,
          sync: false
        }
      },
      links: {
        enable: true,
        distance: isDark ? 180 : 150,
        color: isDark ? "#ffffff40" : "#00000040",
        opacity: 0.4,
        width: 1,
        triangles: {
          enable: true,
          opacity: 0.1
        },
        shadow: {
          enable: true,
          blur: 5,
          color: isDark ? "#3a86ff" : "#3a86ff",
        }
      },
      move: {
        enable: true,
        speed: isDark ? 2 : 1.5,
        direction: "none",
        random: true,
        straight: false,
        outModes: {
          default: "bounce",
          top: "bounce",
          right: "bounce",
          bottom: "bounce",
          left: "bounce"
        },
        attract: {
          enable: true,
          rotateX: 800,
          rotateY: 1600
        },
        trail: {
          enable: true,
          length: 3,
          fillColor: "#000000"
        }
      },
      twinkle: {
        lines: {
          enable: true,
          frequency: 0.1,
          opacity: 1
        },
        particles: {
          enable: true,
          frequency: 0.08,
          opacity: 1
        }
      },
      wobble: {
        distance: 8,
        enable: true,
        speed: {
          min: -8,
          max: 8
        },
        sync: false
      },
      orbit: {
        enable: true,
        speed: 3,
        radius: 15
      },
      roll: {
        darken: {
          enable: true,
          value: 15
        },
        enlighten: {
          enable: true,
          value: 15
        },
        enable: true,
        mode: "vertical",
        speed: {
          min: 5,
          max: 15
        }
      }
    },
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: {
          enable: true,
          mode: ["grab", "bubble", "connect"]
        },
        onClick: {
          enable: true,
          mode: ["push", "remove", "repulse", "bubble"]
        },
        onDiv: {
          selectors: ["#particle-canvas"],
          enable: true,
          mode: "bounce",
          type: "rectangle"
        },
        resize: true
      },
      modes: {
        bubble: {
          distance: 250,
          size: 10,
          duration: 1,
          opacity: 0.8,
          speed: 3,
          color: {
            value: ["#3a86ff", "#8338ec", "#ff006e"]
          }
        },
        push: {
          quantity: 6,
          groups: ["color1", "color2", "color3"]
        },
        repulse: {
          distance: 150,
          duration: 0.8,
          factor: 50,
          speed: 2,
          maxSpeed: 20
        },
        grab: {
          distance: 180,
          links: {
            opacity: 0.5,
            color: {
              value: "#3a86ff"
            }
          }
        },
        connect: {
          distance: 200,
          links: {
            opacity: 0.3
          },
          radius: 150
        },
        slow: {
          factor: 2,
          radius: 200
        }
      }
    },
    detectRetina: true,
    motion: {
      disable: false,
      reduce: {
        factor: 4,
        value: true
      }
    },
    pauseOnBlur: true,
    backgroundMask: {
      enable: true,
      cover: {
        color: {
          value: "#000000"
        },
        opacity: isDark ? 0.1 : 0.05
      }
    },
    particlesGroups: {
      color1: {
        number: {
          value: 20
        },
        color: {
          value: "#ff0000"
        }
      },
      color2: {
        number: {
          value: 20
        },
        color: {
          value: "#00ff00"
        }
      },
      color3: {
        number: {
          value: 20
        },
        color: {
          value: "#0000ff"
        }
      }
    },
    background: {
      color: "transparent",
      image: "",
      position: "50% 50%",
      repeat: "no-repeat",
      size: "cover"
    },
    emitters: {
      direction: "top",
      life: {
        count: 0,
        duration: 3,
        delay: 5
      },
      rate: {
        delay: 0.1,
        quantity: 5
      },
      size: {
        width: 100,
        height: 10
      },
      position: {
        y: 100,
        x: 50
      }
    }
  }), [isDark, mousePosition]);

  if (!mounted) {
    return null;
  }

  return (
    <div 
      id="particle-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        opacity: 0.7,
        transition: 'opacity 0.5s ease-in-out'
      }}
    >
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particleOptions}
      />
      {/* Additional visual elements */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, ${
            isDark ? 'rgba(58, 134, 255, 0.15)' : 'rgba(0, 0, 0, 0.03)'
          } 0%, transparent 70%)`,
          pointerEvents: 'none',
          transition: 'background 0.1s ease-out'
        }}
      />
    </div>
  );
};

export default React.memo(ParticlesBackground);
