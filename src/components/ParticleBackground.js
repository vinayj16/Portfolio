import React, { useEffect, useState, useMemo } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadFull } from 'tsparticles';
import { useTheme } from '@mui/material/styles';

const ParticleBackground = () => {
  const theme = useTheme();
  const [init, setInit] = useState(false);

  // Initialize particles engine
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  // Memoize particle options to prevent unnecessary recalculations
  const particleOptions = useMemo(() => ({
    particles: {
      number: {
        value: 100,
        density: {
          enable: true,
          value_area: 800
        }
      },
      color: {
        value: theme.palette.mode === 'dark'
          ? ['#6366F1', '#EC4899', '#10B981', '#3B82F6', '#8B5CF6']
          : ['#3B82F6', '#1D4ED8', '#1E40AF', '#1E3A8A', '#6366F1']
      },
      shape: {
        type: ['circle', 'triangle', 'polygon'],
        stroke: {
          width: 0,
          color: theme.palette.mode === 'dark' ? '#000000' : '#FFFFFF'
        },
        polygon: {
          nb_sides: 5
        }
      },
      opacity: {
        value: theme.palette.mode === 'dark' ? 0.5 : 0.3,
        random: true,
        anim: {
          enable: true,
          speed: 1,
          opacity_min: 0.1,
          sync: false
        }
      },
      size: {
        value: 3,
        random: true,
        anim: {
          enable: true,
          speed: 2,
          size_min: 0.1,
          sync: false
        }
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: theme.palette.primary.main,
        opacity: theme.palette.mode === 'dark' ? 0.4 : 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 1.5,
        direction: 'none',
        random: false,
        straight: false,
        out_mode: 'out',
        bounce: false,
        attract: {
          enable: true,
          rotateX: 600,
          rotateY: 1200
        }
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: {
          enable: true,
          mode: ['grab', 'bubble', 'repulse']
        },
        onclick: {
          enable: true,
          mode: 'push'
        },
        resize: true
      },
      modes: {
        grab: {
          distance: 140,
          line_linked: {
            opacity: 0.8
          }
        },
        bubble: {
          distance: 200,
          size: 6,
          duration: 2,
          opacity: 0.8,
          speed: 3,
          color: {
            value: theme.palette.mode === 'dark'
              ? ['#6366F1', '#EC4899', '#10B981']
              : ['#3B82F6', '#1D4ED8', '#1E40AF']
          }
        },
        repulse: {
          distance: 100,
          duration: 0.4
        },
        push: {
          particles_nb: 4
        },
        remove: {
          particles_nb: 2
        }
      }
    },
    retina_detect: true,
    background: {
      color: 'transparent',
      position: '50% 50%',
      repeat: 'no-repeat',
      size: 'cover'
    },
    fpsLimit: 60,
    fullScreen: {
      enable: true,
      zIndex: 0
    }
  }), [theme.palette.mode]);

  if (!init) {
    return null;
  }

  return (
    <Particles
      id="tsparticles"
      options={particleOptions}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none' // Ensure particles don't interfere with interactions
      }}
    />
  );
};

export default ParticleBackground;