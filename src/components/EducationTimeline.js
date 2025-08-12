import React from 'react';
import { Box, Container, Typography, Paper, useTheme, Divider, Chip } from '@mui/material';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import {
  School,
  EmojiEvents,
  Code,
  Psychology,
  AutoAwesome,
  Star,
  CalendarMonth
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

const EducationTimeline = () => {
  const theme = useTheme();

  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const timelineItems = [
    {
      year: '2022 - 2026',
      title: 'B.Tech in Computer Science and Engineering',
      institution: 'CMR Engineering College, Hyderabad',
      description: 'Focusing on Data Structures, Algorithms, Web Development, and UI/UX Design',
      achievements: [
        { text: 'CGPA: 8.3', icon: <Star sx={{ fontSize: '0.8rem' }} /> },
        { text: 'Student Member, Computer Society of India', icon: <Code sx={{ fontSize: '0.8rem' }} /> },
        { text: 'Student Member, AI Club', icon: <Psychology sx={{ fontSize: '0.8rem' }} /> }
      ],
      type: 'education',
      icon: <School sx={{ color: theme.palette.primary.main }} />,
      color: theme.palette.primary.main
    },
    {
      year: '2020 - 2022',
      title: 'Intermediate Education',
      institution: 'Narayana Junior College, Telangana',
      description: 'State Board of Intermediate Education with focus on Mathematics and Sciences',
      achievements: [
        { text: 'CGPA: 8.3', icon: <Star sx={{ fontSize: '0.8rem' }} /> },
        { text: 'Participated in academic competitions', icon: <EmojiEvents sx={{ fontSize: '0.8rem' }} /> }
      ],
      type: 'education',
      icon: <School sx={{ color: theme.palette.primary.main }} />,
      color: theme.palette.primary.main
    },
    {
      year: '2019 - 2020',
      title: 'Secondary Education',
      institution: 'St Joseph\'s High School, Telangana',
      description: 'Board of Secondary Education with excellent academic performance',
      achievements: [
        { text: 'CGPA: 10.0', icon: <Star sx={{ fontSize: '0.8rem' }} /> },
        { text: 'Perfect score in Mathematics', icon: <AutoAwesome sx={{ fontSize: '0.8rem' }} /> }
      ],
      type: 'education',
      icon: <School sx={{ color: theme.palette.primary.main }} />,
      color: theme.palette.primary.main
    }
  ];

  const achievementColors = [
    theme.palette.primary.light,
    theme.palette.secondary.light,
    theme.palette.success.light,
    theme.palette.info.light
  ];

  return (
    <Box
      id="education"
      sx={{
        py: { xs: 6, md: 10 },
        background: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f9f9f9',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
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
                fontWeight: 800,
                mb: 2,
                background: 'linear-gradient(90deg, #3a86ff 0%, #2563eb 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block',
              }}
              data-aos="fade-up"
            >
              Education & Achievements
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 6,
                textAlign: 'center',
                color: theme.palette.text.secondary,
                maxWidth: '800px',
                mx: 'auto',
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.8,
              }}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              My academic journey, achievements, and continuous learning path
            </Typography>
          </motion.div>
        </Box>

        {/* Timeline */}
        <Timeline position="alternate">
          {timelineItems.map((item, index) => (
            <TimelineItem key={index}>
              {/* Year Display */}
              <TimelineOppositeContent
                sx={{
                  m: 'auto 0',
                  display: { xs: 'none', md: 'block' }
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Paper
                    elevation={2}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                      textAlign: 'center',
                      minWidth: '120px',
                      border: theme.palette.mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
                        fontSize: '1.1rem'
                      }}
                    >
                      {item.year}
                    </Typography>
                  </Paper>
                </motion.div>
              </TimelineOppositeContent>

              {/* Timeline Dot and Connector */}
              <TimelineSeparator>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  <TimelineDot
                    sx={{
                      bgcolor: theme.palette.primary.main,
                      boxShadow: `0 0 10px ${theme.palette.primary.light}`,
                      p: 1.5,
                      border: `2px solid ${theme.palette.background.paper}`
                    }}
                  >
                    {item.icon}
                  </TimelineDot>
                </motion.div>
                {index < timelineItems.length - 1 && (
                  <TimelineConnector
                    sx={{
                      background: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : theme.palette.primary.light,
                      width: '3px'
                    }}
                  />
                )}
              </TimelineSeparator>

              {/* Timeline Content */}
              <TimelineContent sx={{ py: 3, px: { xs: 1, md: 2 }, width: { xs: '100%', md: '70%' } }}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                  <Paper
                    elevation={3}
                    sx={{
                      p: 3,
                      borderRadius: 4,
                      background: theme.palette.mode === 'dark' ? 'rgba(17, 17, 17, 0.8)' : '#fff',
                      backdropFilter: 'blur(10px)',
                      border: theme.palette.mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.05)',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
                        opacity: 0,
                        transition: 'opacity 0.3s ease-in-out',
                      },
                      '&:hover': {
                        '&:before': {
                          opacity: 0.05
                        }
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <CalendarMonth sx={{ color: theme.palette.primary.main, mr: 1 }} />
                      <Typography
                        variant="subtitle2"
                        sx={{
                          color: theme.palette.text.secondary,
                          fontWeight: 500
                        }}
                      >
                        {item.year}
                      </Typography>
                    </Box>

                    <Typography
                      variant="h5"
                      component="h3"
                      sx={{
                        fontWeight: 700,
                        mb: 1,
                        color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
                        background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        display: 'inline-block'
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      variant="subtitle1"
                      sx={{
                        color: theme.palette.text.primary,
                        fontWeight: 600,
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      <School sx={{ color: theme.palette.primary.main, mr: 1, fontSize: '1rem' }} />
                      {item.institution}
                    </Typography>

                    <Typography
                      variant="body1"
                      sx={{
                        color: theme.palette.text.secondary,
                        mb: 3,
                        lineHeight: 1.6
                      }}
                    >
                      {item.description}
                    </Typography>

                    <Divider sx={{ my: 2, bgcolor: theme.palette.divider }} />

                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: theme.palette.text.primary,
                        fontWeight: 600,
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      <EmojiEvents sx={{ color: theme.palette.primary.main, mr: 1, fontSize: '1rem' }} />
                      Key Achievements
                    </Typography>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {item.achievements.map((achievement, i) => (
                        <Chip
                          key={i}
                          icon={achievement.icon}
                          label={achievement.text}
                          sx={{
                            backgroundColor: achievementColors[i % achievementColors.length],
                            color: theme.palette.getContrastText(achievementColors[i % achievementColors.length]),
                            fontWeight: 500,
                            borderRadius: 1,
                            border: `1px solid ${theme.palette.divider}`,
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: `0 2px 4px ${theme.palette.primary.light}`
                            }
                          }}
                        />
                      ))}
                    </Box>
                  </Paper>
                </motion.div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </Box>
  );
};

export default EducationTimeline;