import { Box, Container, Typography, Grid, useTheme, Divider, Button, Card, Chip, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import { Email, Phone, GitHub, LinkedIn, Laptop, Code, Build, School, Work, Person, Download, Psychology } from '@mui/icons-material';

// Custom scrollbar styles
const scrollbarStyles = `
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #666;
  }
`;

const skillsCategories = [
  {
    title: 'Frontend Development',
    icon: <Laptop sx={{ fontSize: 36, color: 'primary.main' }} />,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Material-UI', 'Responsive Design', 'Redux', 'Next.js']
  },
  {
    title: 'Backend Development',
    icon: <Code sx={{ fontSize: 36, color: 'primary.main' }} />,
    skills: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'SQL', 'Authentication', 'GraphQL', 'Firebase']
  },
  {
    title: 'Tools & Technologies',
    icon: <Build sx={{ fontSize: 36, color: 'primary.main' }} />,
    skills: ['Git', 'Docker', 'VS Code', 'Postman', 'Linux', 'AWS', 'GCP', 'CI/CD']
  },
  {
    title: 'Soft Skills',
    icon: <Psychology sx={{ fontSize: 36, color: 'primary.main' }} />,
    skills: ['Problem Solving', 'Teamwork', 'Communication', 'Time Management', 'Adaptability', 'Leadership', 'Mentoring']
  }
];

const About = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <Box
      component="section"
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2, sm: 3 },
        position: 'relative',
        bgcolor: 'background.default',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      <style>{scrollbarStyles}</style>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, position: 'relative' }}>
        {/* Header Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          sx={{ mb: { xs: 8, md: 10 } }}
        >
          <Box sx={{ 
            textAlign: 'center',
            maxWidth: '800px',
            mx: 'auto',
            px: { xs: 1, sm: 2 }
          }}>
            <motion.div variants={itemVariants}>
              <Typography
                variant="h3"
                component="h2"
                sx={{
                  fontWeight: 800,
                  mb: 2,
                  background: theme.palette.mode === 'dark'
                    ? 'linear-gradient(90deg, #ffffff, #cbd5e1)'
                    : 'linear-gradient(90deg, #000000, #444444)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block',
                  fontSize: { xs: '2.2rem', sm: '2.5rem', md: '3rem' },
                  lineHeight: 1.2,
                  letterSpacing: '-0.5px',
                  position: 'relative',
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80px',
                    height: '4px',
                    background: theme.palette.primary.main,
                    borderRadius: 2
                  }
                }}
              >
                About Me
              </Typography>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  maxWidth: '800px',
                  mx: 'auto',
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.8,
                  fontWeight: 400,
                  mt: 3,
                  opacity: 0.9
                }}
              >
                Get to know more about my background, skills, and what drives me in the world of technology.
              </Typography>
            </motion.div>
          </Box>
        </motion.div>

        {/* Main Content Grid */}
        <Grid container spacing={4} sx={{ mb: { xs: 6, md: 8 } }}>
          {/* Left Sidebar - Sticky Info Card */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Box sx={{ 
                position: isMobile ? 'static' : 'sticky',
                top: '100px',
                '& > *:not(:last-child)': { 
                  mb: 3,
                  p: { xs: 2.5, sm: 3 },
                  bgcolor: 'background.paper',
                  borderRadius: 2,
                  boxShadow: theme.shadows[2],
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: theme.shadows[6],
                    transform: 'translateY(-2px)'
                  }
                }
              }}>
                {/* Profile Card */}
                <Box>
                  <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                    <Typography variant="h5" component="h1" sx={{ 
                      fontWeight: 700, 
                      mb: 1.5,
                      color: 'text.primary',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5
                    }}>
                      <Person color="primary" fontSize="medium" />
                      Palli Vinay
                    </Typography>
                    <Typography variant="subtitle1" sx={{ 
                      color: 'text.secondary',
                      mb: 3,
                      fontWeight: 500,
                      pl: 4
                    }}>
                      Full Stack Developer & Computer Science Student
                    </Typography>
                    
                    <Divider sx={{ my: 3, borderColor: 'divider' }} />
                    
                    <Box sx={{ '& > *:not(:last-child)': { mb: 2.5 } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1, borderRadius: 1, '&:hover': { bgcolor: 'action.hover' } }}>
                        <Email color="primary" fontSize="small" />
                        <Typography variant="body2">vinays15201718@gmail.com</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1, borderRadius: 1, '&:hover': { bgcolor: 'action.hover' } }}>
                        <Phone color="primary" fontSize="small" />
                        <Typography variant="body2">+91 9963423160</Typography>
                      </Box>
                      
                      <Box sx={{ mt: 3, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
                        <Button
                          variant="contained"
                          color="primary"
                          fullWidth
                          component="a"
                          href={`${process.env.PUBLIC_URL}/VINAYresume.docx.pdf`}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          startIcon={<Download />}
                          sx={{
                            textTransform: 'none',
                            fontWeight: 500,
                            py: 1.5,
                            borderRadius: 2,
                            boxShadow: 'none',
                            '&:hover': {
                              boxShadow: theme.shadows[4],
                              transform: 'translateY(-2px)'
                            },
                            transition: 'all 0.3s ease-in-out'
                          }}
                        >
                          Download Resume
                        </Button>
                      </Box>
                    </Box>
                  </motion.div>
                </Box>
                
                {/* Education & Experience */}
                <Box>
                  <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 600, 
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        color: 'text.primary'
                      }}>
                        <School color="primary" fontSize="small" />
                        Education
                      </Typography>
                      <Box sx={{ pl: 4.5 }}>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>B.Tech in CSE</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>2021 - 2025</Typography>
                      </Box>
                    </Box>
                    
                    <Box>
                      <Typography variant="h6" sx={{ 
                        fontWeight: 600, 
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        color: 'text.primary'
                      }}>
                        <Work color="primary" fontSize="small" />
                        Experience
                      </Typography>
                      <Box sx={{ pl: 4.5 }}>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>2+ Years</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>Full Stack Development</Typography>
                      </Box>
                    </Box>
                  </motion.div>
                </Box>
                
                {/* Social Links */}
                <Box>
                  <motion.div 
                    variants={fadeIn} 
                    initial="hidden" 
                    whileInView="visible" 
                    viewport={{ once: true, margin: '-50px' }}
                  >
                    <Typography variant="h6" sx={{ 
                      fontWeight: 600, 
                      mb: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      color: 'text.primary'
                    }}>
                      <Code color="primary" fontSize="small" />
                      Connect With Me
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                      <Button
                        variant="outlined"
                        color="primary"
                        startIcon={<LinkedIn />}
                        href="https://www.linkedin.com/in/vinay-p-265246298"
                        target="_blank"
                        rel="noopener noreferrer"
                        fullWidth
                        sx={{
                          textTransform: 'none',
                          fontWeight: 500,
                          py: 1.2,
                          borderRadius: 2,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: theme.shadows[3]
                          }
                        }}
                      >
                        LinkedIn
                      </Button>
                      <Button
                        variant="outlined"
                        color="primary"
                        startIcon={<GitHub />}
                        href="https://github.com/vinayj16"
                        target="_blank"
                        rel="noopener noreferrer"
                        fullWidth
                        sx={{
                          textTransform: 'none',
                          fontWeight: 500,
                          py: 1.2,
                          borderRadius: 2,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: theme.shadows[3]
                          }
                        }}
                      >
                        GitHub
                      </Button>
                    </Box>
                  </motion.div>
                </Box>
              </Box>
            </motion.div>
          </Grid>

          {/* Right Side - Main Content */}
          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {/* About Me Section */}
              <Box sx={{ 
                mb: 4,
                p: { xs: 3, md: 4 },
                bgcolor: 'background.paper',
                borderRadius: 2,
                boxShadow: theme.shadows[2],
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: theme.shadows[6],
                  transform: 'translateY(-2px)'
                }
              }}>
                <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  <Box sx={{ position: 'relative' }}>
                    <Typography variant="h4" component="h2" sx={{ 
                      fontWeight: 700, 
                      mb: 3,
                      color: 'text.primary',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2
                    }}>
                      <Person color="primary" fontSize="large" />
                      My Story
                    </Typography>
                    
                    <Box sx={{ '& > *:not(:last-child)': { mb: 2.5 } }}>
                      <motion.div variants={itemVariants}>
                        <Typography variant="body1" sx={{ 
                          lineHeight: 1.8, 
                          color: 'text.secondary',
                          textAlign: 'justify'
                        }}>
                          As a passionate Computer Science and Engineering student, I've dedicated myself to mastering the art of software development. My journey began with a curiosity about how things work, which evolved into a deep love for creating impactful digital solutions. With a strong foundation in Data Structures, Algorithms, and Full-Stack Development, I thrive on turning complex problems into elegant, efficient code.
                        </Typography>
                      </motion.div>
                      
                      <motion.div variants={itemVariants}>
                        <Typography variant="body1" sx={{ 
                          lineHeight: 1.8, 
                          color: 'text.secondary',
                          textAlign: 'justify'
                        }}>
                          My expertise spans across modern web technologies, cloud computing (AWS, GCP), and AI-driven applications. I'm particularly passionate about building scalable systems and intuitive user experiences. What drives me is the endless potential of technology to solve real-world problems and make a positive impact on people's lives.
                        </Typography>
                      </motion.div>
                      
                      <motion.div variants={itemVariants}>
                        <Box sx={{ 
                          mt: 3, 
                          pt: 2, 
                          borderTop: `1px solid ${theme.palette.divider}`,
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 2
                        }}>
                          <Chip 
                            label="Full Stack Development" 
                            color="primary" 
                            variant="outlined"
                            sx={{ fontWeight: 500 }}
                          />
                          <Chip 
                            label="Cloud Computing" 
                            color="primary" 
                            variant="outlined"
                            sx={{ fontWeight: 500 }}
                          />
                          <Chip 
                            label="UI/UX Design" 
                            color="primary" 
                            variant="outlined"
                            sx={{ fontWeight: 500 }}
                          />
                          <Chip 
                            label="Problem Solving" 
                            color="primary" 
                            variant="outlined"
                            sx={{ fontWeight: 500 }}
                          />
                        </Box>
                      </motion.div>
                    </Box>
                  </Box>
                </motion.div>
              </Box>
            </motion.div>
          </Grid>
        </Grid>

        {/* Add space after About Me section */}
        <Box sx={{ height: { xs: 40, md: 60 } }} />

        {/* Skills Section */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Typography 
            variant="h4" 
            component="h2" 
            sx={{ 
              fontWeight: 700, 
              mb: 4,
              color: 'text.primary',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              position: 'relative',
              pb: 2,
              '&:after': {
                content: '""',
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '80px',
                height: '4px',
                background: theme.palette.primary.main,
                borderRadius: 2
              }
            }}
          >
            <Code color="primary" fontSize="large" />
            My Skills & Expertise
          </Typography>
        </motion.div>

        <Box sx={{ 
          mb: { xs: 6, md: 8 },
          p: { xs: 3, md: 4 },
          bgcolor: 'background.paper',
          borderRadius: 2,
          boxShadow: theme.shadows[2],
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: theme.shadows[6],
            transform: 'translateY(-2px)'
          }
        }}>
          <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            
            <Grid container spacing={3}>
              {skillsCategories.map((category, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      sx={{
                        height: '100%',
                        p: 2.5,
                        borderRadius: 2,
                        boxShadow: 'none',
                        border: `1px solid ${theme.palette.divider}`,
                        bgcolor: 'transparent',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-5px)',
                          boxShadow: theme.shadows[3],
                          bgcolor: theme.palette.mode === 'dark' 
                            ? 'rgba(255, 255, 255, 0.03)' 
                            : 'rgba(0, 0, 0, 0.01)'
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Box sx={{
                          width: 50,
                          height: 50,
                          borderRadius: 2,
                          bgcolor: theme.palette.mode === 'dark' 
                            ? 'rgba(25, 118, 210, 0.15)' 
                            : 'rgba(25, 118, 210, 0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mr: 2,
                          flexShrink: 0
                        }}>
                          {category.icon}
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                          {category.title}
                        </Typography>
                      </Box>
                      <Box sx={{ 
                        display: 'flex', 
                        flexWrap: 'wrap', 
                        gap: 1, 
                        mt: 2,
                        '& .MuiChip-root': {
                          borderRadius: 1.5,
                          fontWeight: 500,
                          fontSize: '0.75rem',
                          height: 28,
                          '&:hover': {
                            transform: 'translateY(-1px)'
                          }
                        }
                      }}>
                        {category.skills.map((skill, i) => (
                          <Chip
                            key={i}
                            label={skill}
                            sx={{
                              bgcolor: theme.palette.mode === 'dark'
                                ? 'rgba(255, 255, 255, 0.05)'
                                : 'rgba(0, 0, 0, 0.03)',
                              color: 'text.primary',
                              border: `1px solid ${theme.palette.divider}`,
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                bgcolor: theme.palette.primary.main,
                                color: theme.palette.primary.contrastText,
                                borderColor: theme.palette.primary.main
                              }
                            }}
                          />
                        ))}
                      </Box>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Box>

        {/* Call to Action */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <Box sx={{
            textAlign: 'center',
            p: { xs: 4, md: 6 },
            borderRadius: 3,
            background: theme.palette.mode === 'dark'
              ? 'linear-gradient(135deg, rgba(25, 118, 210, 0.15), rgba(25, 118, 210, 0.05))'
              : 'linear-gradient(135deg, rgba(25, 118, 210, 0.08), rgba(25, 118, 210, 0.03))',
            border: `1px solid ${theme.palette.mode === 'dark' 
              ? 'rgba(96, 165, 250, 0.2)' 
              : 'rgba(25, 118, 210, 0.1)'}`,
            position: 'relative',
            overflow: 'hidden',
            '&:before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: theme.palette.primary.main,
              transform: 'scaleX(0)',
              transformOrigin: 'left',
              transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
            },
            '&:hover:before': {
              transform: 'scaleX(1)'
            }
          }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Typography 
                variant="h4" 
                sx={{ 
                  fontWeight: 700, 
                  mb: 3,
                  background: theme.palette.mode === 'dark'
                    ? 'linear-gradient(90deg, #ffffff, #cbd5e1)'
                    : 'linear-gradient(90deg, #000000, #444444)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block',
                  position: 'relative',
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80px',
                    height: '4px',
                    background: theme.palette.primary.main,
                    borderRadius: 2
                  }
                }}
              >
                Let's Work Together!
              </Typography>
              
              <Typography 
                variant="body1" 
                sx={{ 
                  mb: 4, 
                  maxWidth: '700px', 
                  mx: 'auto', 
                  color: 'text.secondary',
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.8
                }}
              >
                I'm currently looking for new opportunities. Whether you have a project in mind or just want to chat about technology, I'd love to hear from you!
              </Typography>
              
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  href="#contact"
                  sx={{
                    px: 5,
                    py: 1.5,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    boxShadow: theme.shadows[2],
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                      boxShadow: theme.shadows[6],
                      transform: 'translateY(-2px)',
                      '&:before': {
                        left: '100%',
                        right: 'auto',
                        width: '0%'
                      }
                    },
                    '&:before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      height: '100%',
                      width: '0%',
                      background: 'rgba(255, 255, 255, 0.2)',
                      transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                    },
                    transition: 'all 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
                    '&:active': {
                      transform: 'translateY(0) scale(0.98)',
                      boxShadow: theme.shadows[2]
                    }
                  }}
                >
                  Get In Touch
                </Button>
              </motion.div>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
export default About;