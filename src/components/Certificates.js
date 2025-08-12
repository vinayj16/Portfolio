import { useState } from 'react';
import { useTheme } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
  Modal,
  Backdrop,
  Fade,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Chip,
  Divider
} from '@mui/material';
import { motion } from 'framer-motion';
import CloseIcon from '@mui/icons-material/Close';
import SchoolIcon from '@mui/icons-material/School';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const certificates = [
  {
    title: 'Redis University - Redis for Java Developers',
    issuer: 'Redis University',
    date: 'August 6, 2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate1.png',
    details: 'RU102J: Redis for Java Developers. Certificate ID: c0f81487e840427bb1da6601773b8e6a.',
    category: 'Development',
    level: 'Advanced'
  },
  {
    title: 'TCS iON Career Edge',
    issuer: 'TCS iON',
    date: 'April 5, 2025',
    image: process.env.PUBLIC_URL + '/certificates/certificate2.png',
    details: 'Young Professional course. Cert ID: 240640-28090828-1016.',
    category: 'Professional',
    level: 'Intermediate'
  },
  {
    title: 'Smart Interviews Gold',
    issuer: 'Smart Interviews',
    date: '2025',
    image: process.env.PUBLIC_URL + '/certificates/certificate3.png',
    details: 'Global Rank: 3142/42699.',
    category: 'Competition',
    level: 'Gold'
  },
  {
    title: 'Smart Interviews Silver',
    issuer: 'Smart Interviews',
    date: '2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate4.png',
    details: 'Global Rank: 5366/33886.',
    category: 'Competition',
    level: 'Silver'
  },
  {
    title: 'Smart Interviews Bronze',
    issuer: 'Smart Interviews',
    date: '2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate5.png',
    details: 'Global Rank: 8371/32571.',
    category: 'Competition',
    level: 'Bronze'
  },
  {
    title: 'NxtWave AI Workshop',
    issuer: 'NxtWave',
    date: 'November 20, 2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate6.png',
    details: 'How to gain career advantage with Generative AI tools.',
    category: 'Workshop',
    level: 'Beginner'
  },
  {
    title: 'NeoCodeathon Appreciation',
    issuer: 'NeoPAT',
    date: 'April 5, 2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate7.png',
    details: 'Creative solutions at Neocodeathon, CMR Engineering College.',
    category: 'Hackathon',
    level: 'Participation'
  },
  {
    title: 'HP LIFE - AI for Beginners',
    issuer: 'HP Foundation',
    date: 'August 7, 2025',
    image: process.env.PUBLIC_URL + '/certificates/certificate8.png',
    details: 'Successfully completed the HP LIFE online course "AI for Beginners". Gained a basic understanding of the impact of artificial intelligence (AI) on the technological landscape. Learned about key AI concepts and their applications, discovered why data is important to AI, how the technology is being used in businesses, and gained an insight into its ethical implications.',
    category: 'Development',
    level: 'Beginner'
  },
  {
    title: 'CS205: Building with Artificial Intelligence',
    issuer: 'Saylor Academy',
    date: '2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate9.png',
    details: 'Successfully completed CS205: Building with Artificial Intelligence. This course covered fundamental AI concepts, machine learning algorithms, and practical applications of AI in software development.',
    category: 'Development',
    level: 'Intermediate'
  },
  {
    title: 'Essentials of Data Visualization using MS Excel',
    issuer: 'UniAthena in partnership with Acacia University',
    date: 'August 25, 2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate10.png',
    details: 'Successfully completed the Professional Development course on Data Visualization using MS Excel. This blockchain-verified certificate demonstrates proficiency in creating effective data visualizations and dashboards using Microsoft Excel. The program was developed and delivered by UniAthena in partnership with Acacia University.',
    category: 'Professional',
    level: 'Intermediate'
  },
  {
    title: 'Introduction to C',
    issuer: 'SoloLearn',
    date: 'June 17, 2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate11.png',
    details: 'Successfully completed the Introduction to C course by SoloLearn. Demonstrated theoretical and practical understanding of C programming fundamentals. Certificate ID: CC•YTXOBWWW',
    category: 'Development',
    level: 'Beginner'
  },
  {
    title: 'Python (Basic)',
    issuer: 'HackerRank',
    date: 'August 6, 2024',
    image: process.env.PUBLIC_URL + '/certificates/certificate12.png',
    details: 'Successfully passed the HackerRank skill certification test for Python (Basic). This certification demonstrates proficiency in fundamental Python programming concepts and problem-solving skills. Certificate ID: 74AF341A79C7',
    category: 'Development',
    level: 'Intermediate'
  },
  {
    title: 'Employability Skills - JobReady',
    issuer: 'Wadhwani Foundation - Council for Skills and Competencies (CSC)',
    date: 'March 20, 2025',
    image: process.env.PUBLIC_URL + '/certificates/certificate13.png',
    details: 'Successfully completed the Employability Skills - JobReady program by Wadhwani Foundation. This comprehensive course focused on developing essential workplace skills and competencies to enhance employability and professional growth.',
    category: 'Professional',
    level: 'Intermediate'
  }
];

const categoryColors = {
  Development: { bg: '#e3f2fd', text: '#0d47a1' },
  Professional: { bg: '#e8f5e9', text: '#1b5e20' },
  Competition: { bg: '#fff8e1', text: '#f57f17' },
  Workshop: { bg: '#fce4ec', text: '#880e4f' },
  Hackathon: { bg: '#f3e5f5', text: '#4a148c' },
  Cloud: { bg: '#e1f5fe', text: '#01579b' }
};

const levelColors = {
  Advanced: { bg: '#0d47a1', text: '#ffffff' },
  Intermediate: { bg: '#1b5e20', text: '#ffffff' },
  Beginner: { bg: '#827717', text: '#ffffff' },
  Gold: { bg: '#ffd700', text: '#000000' },
  Silver: { bg: '#a9a9a9', text: '#000000' },
  Bronze: { bg: '#cd7f32', text: '#ffffff' },
  Participation: { bg: '#6a1b9a', text: '#ffffff' }
};

const Certificates = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleOpen = (cert) => {
    setSelected(cert);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelected(null);
  };

  const getCategoryColor = (category) => {
    return categoryColors[category] || { bg: '#e0e0e0', text: '#000000' };
  };

  const getLevelColor = (level) => {
    return levelColors[level] || { bg: '#757575', text: '#ffffff' };
  };

  return (
    <Box id="certificates" sx={{
      py: { xs: 6, md: 10 },
      background: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f9f9f9',
      minHeight: '100vh'
    }}>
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
            >
              My Certifications
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: theme.palette.text.secondary,
                maxWidth: '800px',
                mx: 'auto',
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.8,
              }}
            >
              Recognitions and achievements from various platforms and organizations that validate my skills and expertise.
            </Typography>
          </motion.div>
        </Box>

        {/* Filter Chips */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6, flexWrap: 'wrap', gap: 1 }}>
          {Object.keys(categoryColors).map((category) => {
            const color = getCategoryColor(category);
            return (
              <Chip
                key={category}
                label={category}
                sx={{
                  backgroundColor: color.bg,
                  color: color.text,
                  fontWeight: 600,
                  borderRadius: 1,
                  px: 2,
                  py: 1
                }}
              />
            );
          })}
        </Box>

        {/* Certificates Grid */}
        <Grid container spacing={4} justifyContent="center">
          {certificates.map((cert, idx) => {
            const categoryColor = getCategoryColor(cert.category);
            const levelColor = getLevelColor(cert.level);

            return (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 3,
                      boxShadow: theme.shadows[4],
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: theme.palette.background.paper,
                      '&:hover': {
                        boxShadow: theme.shadows[8],
                        transform: 'translateY(-5px)'
                      }
                    }}
                    onClick={() => handleOpen(cert)}
                  >
                    <Box sx={{
                      p: 2,
                      height: 200,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: theme.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5',
                      borderTopLeftRadius: 12,
                      borderTopRightRadius: 12,
                    }}>
                      <CardMedia
                        component="img"
                        image={cert.image}
                        alt={cert.title}
                        sx={{
                          height: '100%',
                          width: '100%',
                          objectFit: 'contain',
                          borderRadius: 1,
                        }}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300x200?text=Certificate';
                        }}
                      />
                    </Box>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Chip
                          label={cert.category}
                          size="small"
                          sx={{
                            backgroundColor: categoryColor.bg,
                            color: categoryColor.text,
                            fontWeight: 600,
                            borderRadius: 1
                          }}
                        />
                        <Chip
                          label={cert.level}
                          size="small"
                          sx={{
                            backgroundColor: levelColor.bg,
                            color: levelColor.text,
                            fontWeight: 600,
                            borderRadius: 1
                          }}
                        />
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          mb: 1,
                          color: theme.palette.text.primary,
                          minHeight: '60px'
                        }}
                      >
                        {cert.title}
                      </Typography>
                      <Divider sx={{ my: 1.5, bgcolor: theme.palette.divider }} />
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <SchoolIcon sx={{ fontSize: 16, color: theme.palette.text.secondary, mr: 1 }} />
                        <Typography variant="body2" color="text.secondary">
                          {cert.issuer}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <CalendarMonthIcon sx={{ fontSize: 16, color: theme.palette.text.secondary, mr: 1 }} />
                        <Typography variant="body2" color="text.secondary">
                          {cert.date}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>

        {/* Certificate Details Modal */}
        <Modal
          open={open}
          onClose={handleClose}
          closeAfterTransition
          BackdropComponent={Backdrop}
          BackdropProps={{
            timeout: 500,
            sx: { backgroundColor: 'rgba(0, 0, 0, 0.8)' }
          }}
        >
          <Fade in={open}>
            <Box sx={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '95vw',
              maxWidth: '900px',
              maxHeight: '90vh',
              background: theme.palette.mode === 'dark' ? '#121212' : '#ffffff',
              borderRadius: 3,
              boxShadow: 24,
              p: 4,
              overflowY: 'auto',
              outline: 'none',
              border: theme.palette.mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'
            }}>
              <IconButton
                onClick={handleClose}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  color: theme.palette.text.primary,
                  backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                  '&:hover': {
                    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'
                  }
                }}
              >
                <CloseIcon />
              </IconButton>

              {selected && (
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{
                    mb: 3,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '40vh',
                    bgcolor: theme.palette.mode === 'dark' ? '#1a1a1a' : '#f5f5f5',
                    borderRadius: 2,
                    p: 2
                  }}>
                    <img
                      src={selected.image}
                      alt={selected.title}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '60vh',
                        objectFit: 'contain',
                        borderRadius: 8
                      }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/800x600?text=Certificate';
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h4"
                    fontWeight={700}
                    gutterBottom
                    sx={{
                      color: theme.palette.text.primary,
                      background: 'linear-gradient(90deg, #3a86ff 0%, #2563eb 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      display: 'inline-block'
                    }}
                  >
                    {selected.title}
                  </Typography>

                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}>
                    <Chip
                      label={selected.category}
                      sx={{
                        backgroundColor: getCategoryColor(selected.category).bg,
                        color: getCategoryColor(selected.category).text,
                        fontWeight: 600,
                        borderRadius: 1,
                        px: 2,
                        py: 1
                      }}
                    />
                    <Chip
                      label={selected.level}
                      sx={{
                        backgroundColor: getLevelColor(selected.level).bg,
                        color: getLevelColor(selected.level).text,
                        fontWeight: 600,
                        borderRadius: 1,
                        px: 2,
                        py: 1
                      }}
                    />
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 1 }}>
                    <SchoolIcon sx={{ color: theme.palette.text.secondary, mr: 1 }} />
                    <Typography variant="subtitle1" color="text.secondary">
                      {selected.issuer}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 3 }}>
                    <CalendarMonthIcon sx={{ color: theme.palette.text.secondary, mr: 1 }} />
                    <Typography variant="body1" color="text.secondary">
                      {selected.date}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 3, bgcolor: theme.palette.divider }} />

                  <Typography
                    variant="body1"
                    sx={{
                      color: theme.palette.text.primary,
                      lineHeight: 1.8,
                      textAlign: 'left',
                      px: { xs: 0, sm: 4 }
                    }}
                  >
                    {selected.details}
                  </Typography>
                </Box>
              )}
            </Box>
          </Fade>
        </Modal>
      </Container>
    </Box>
  );
};

export default Certificates;