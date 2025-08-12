import React from 'react';
import { Box, Container, Typography, Link, IconButton, useTheme, useMediaQuery, Grid, Divider, Chip } from '@mui/material';
import { GitHub, LinkedIn, Email, Phone, LocationOn, Code, Favorite } from '@mui/icons-material';
import { motion } from 'framer-motion';

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const currentYear = new Date().getFullYear();

  // Social media links
  const socialLinks = [
    { icon: <GitHub />, url: 'https://github.com/vinayj16', label: 'GitHub', color: '#333' },
    { icon: <LinkedIn />, url: 'https://www.linkedin.com/in/vinay-p-265246298', label: 'LinkedIn', color: '#0077B5' },
    { icon: <Email />, url: 'mailto:228r1a05g8@gmail.com', label: 'Email', color: '#EA4335' },
    { icon: <Phone />, url: 'tel:+919963423160', label: 'Phone', color: '#34A853' },
  ];

  const quickLinks = [
    { text: 'About', url: '#about' },
    { text: 'Projects', url: '#projects' },
    { text: 'Skills', url: '#skills' },
    { text: 'Certificates', url: '#certificates' },
    { text: 'Education', url: '#education' },
    { text: 'Contact', url: '#contact' },
  ];

  const technologies = [
    'React', 'Node.js', 'JavaScript', 'Python', 'MongoDB', 'Express.js'
  ];

  return (
    <Box 
      component="footer" 
      sx={{
        py: 6,
        backgroundColor: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f8fafc',
        borderTop: `1px solid ${theme.palette.divider}`,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* About Section */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 700, 
                  mb: 2,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Palli Vinay
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
                Full Stack Developer passionate about creating innovative web solutions. 
                Currently pursuing Computer Science Engineering and building amazing projects.
              </Typography>
              
              {/* Contact Info */}
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <LocationOn sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  Hyderabad, Telangana, India
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Email sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  228r1a05g8@gmail.com
                </Typography>
              </Box>
            </motion.div>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Quick Links
              </Typography>
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.url}
                  color="text.secondary"
                  underline="none"
                  sx={{
                    display: 'block',
                    mb: 1,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: theme.palette.primary.main,
                      transform: 'translateX(5px)'
                    },
                  }}
                >
                  {link.text}
                </Link>
              ))}
            </motion.div>
          </Grid>

          {/* Technologies */}
          <Grid item xs={12} sm={6} md={3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Technologies
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {technologies.map((tech, index) => (
                  <Chip
                    key={index}
                    label={tech}
                    size="small"
                    icon={<Code sx={{ fontSize: 14 }} />}
                    sx={{
                      bgcolor: theme.palette.mode === 'dark' 
                        ? 'rgba(255, 255, 255, 0.08)' 
                        : 'rgba(0, 0, 0, 0.04)',
                      color: theme.palette.text.secondary,
                      '&:hover': {
                        bgcolor: theme.palette.primary.main,
                        color: theme.palette.primary.contrastText,
                        transform: 'scale(1.05)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                  />
                ))}
              </Box>
            </motion.div>
          </Grid>

          {/* Social Links */}
          <Grid item xs={12} md={3}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Connect With Me
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {socialLinks.map((social, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <IconButton
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      sx={{
                        color: theme.palette.text.secondary,
                        bgcolor: theme.palette.mode === 'dark' 
                          ? 'rgba(255, 255, 255, 0.05)' 
                          : 'rgba(0, 0, 0, 0.03)',
                        border: `1px solid ${theme.palette.divider}`,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          color: social.color,
                          bgcolor: theme.palette.mode === 'dark' 
                            ? 'rgba(255, 255, 255, 0.1)' 
                            : 'rgba(0, 0, 0, 0.05)',
                          borderColor: social.color,
                          boxShadow: `0 4px 12px ${social.color}30`
                        },
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              © {currentYear} Palli Vinay. All rights reserved.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
              Made with <Favorite sx={{ fontSize: 16, color: '#e91e63' }} /> using React & Material-UI
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Footer;