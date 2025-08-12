import React, { useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  useTheme
} from '@mui/material';
import { motion } from 'framer-motion';
import SkillCard from './SkillCard';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ParticleBackground from './ParticleBackground';
import {
  Code as CodeIcon,
  Language as LanguageIcon,
  Storage as StorageIcon,
  Build as BuildIcon,
  AutoAwesome as AutoAwesomeIcon,
  Psychology
} from '@mui/icons-material';

const Skills = () => {
  const theme = useTheme();

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // Define skill categories with icons
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <CodeIcon sx={{ fontSize: 28 }} />,
      skills: ['C', 'C++', 'Java', 'JavaScript', 'Python', 'PHP', 'SQL'],
      color: theme.palette.primary.main
    },
    {
      title: 'Web Technologies',
      icon: <LanguageIcon sx={{ fontSize: 28 }} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'UI/UX Design'],
      color: theme.palette.secondary.main
    },
    {
      title: 'Cloud & DevOps',
      icon: <AutoAwesomeIcon sx={{ fontSize: 28 }} />,
      skills: ['AWS EC2', 'AWS S3', 'AWS Lambda', 'API Gateway', 'GCP Compute Engine', 'Docker', 'gcloud CLI'],
      color: theme.palette.warning.main
    },
    {
      title: 'Databases',
      icon: <StorageIcon sx={{ fontSize: 28 }} />,
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL'],
      color: theme.palette.success.main
    },
    {
      title: 'Tools & Frameworks',
      icon: <BuildIcon sx={{ fontSize: 28 }} />,
      skills: ['Git & GitHub', 'VSCode', 'PyCharm', 'Eclipse', 'XAMPP', 'Figma', 'Canva', 'Postman'],
      color: theme.palette.info.main
    },
    {
      title: 'Productivity & Design',
      icon: <Psychology sx={{ fontSize: 28 }} />,
      skills: ['MS Word', 'MS Excel', 'PowerPoint', 'Data Visualization', 'Problem Solving', 'Algorithms', 'Data Structures'],
      color: theme.palette.error.main
    }
  ];



  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f9f9f9',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh'
      }}
    >
      {/* Particle Background */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: theme.palette.mode === 'dark' ? 0.05 : 0.03,
          zIndex: 0
        }}
      >
        <ParticleBackground />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h3"
            component="h2"
            sx={{
              mb: 2,
              textAlign: 'center',
              fontWeight: 800,
              color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
              position: 'relative',
              '&::after': {
                content: '""',
                display: 'block',
                width: '80px',
                height: '4px',
                background: theme.palette.primary.main,
                margin: '16px auto 0',
                borderRadius: '2px',
              }
            }}
            data-aos="fade-up"
          >
            Skills & Expertise
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{
              textAlign: 'center',
              color: theme.palette.text.secondary,
              maxWidth: '800px',
              mx: 'auto',
              mb: { xs: 4, md: 6 },
              px: { xs: 2, sm: 0 },
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.7,
            }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            A diverse set of technical skills and competencies gained through academic studies and hands-on projects
          </Typography>
        </motion.div>



        {/* Skills Grid */}
        <Grid container spacing={4}>
          {skillCategories.map((category, categoryIndex) => (
            <Grid item xs={12} md={6} key={categoryIndex}>
              <SkillCard category={category} index={categoryIndex} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;