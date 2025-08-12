import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  TextField,
  Button,
  useTheme,
  Snackbar,
  Alert,
  CircularProgress,
  Link,
  InputAdornment,
  Divider,
  Chip
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  LinkedIn as LinkedInIcon,
  GitHub as GitHubIcon,
  Send as SendIcon,
  Person as PersonIcon,
  Subject as SubjectIcon,
  School as SchoolIcon
} from '@mui/icons-material';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {
  const theme = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const form = useRef();

  const socialLinks = [
    {
      icon: <LinkedInIcon sx={{ fontSize: 28 }} />,
      url: 'https://www.linkedin.com/in/vinay-p-265246298',
      label: 'LinkedIn',
      color: '#0077B5',
      value: 'vinay-p-265246298'
    },
    {
      icon: <GitHubIcon sx={{ fontSize: 28 }} />,
      url: 'https://github.com/vinayj16',
      label: 'GitHub',
      color: '#333333',
      value: 'vinayj16'
    },
    {
      icon: <EmailIcon sx={{ fontSize: 28 }} />,
      url: 'mailto:vinays15201718@gmail.com',
      label: 'Email',
      color: '#EA4335',
      value: 'vinays15201718@gmail.com'
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 28 }} />,
      url: 'tel:+919963423160',
      label: 'Phone',
      color: '#34A853',
      value: '+91-9963423160'
    },
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Initialize EmailJS with your public key
      emailjs.init('zsWPb_hnYrlm8T_gF');

      // Send the email using EmailJS
      await emailjs.sendForm(
        'default_service', // Service ID
        'template_rxg1wnv', // Template ID
        form.current,
        'zsWPb_hnYrlm8T_gF' // Public Key
      );

      setSnackbar({
        open: true,
        message: 'Your message has been sent successfully!',
        severity: 'success'
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Error sending email:', error);
      setSnackbar({
        open: true,
        message: 'Failed to send message. Please try again later.',
        severity: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 4, md: 6 },
        background: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f9f9f9',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 5 } }}>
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
                letterSpacing: '-1px',
              }}
              data-aos="fade-up"
            >
              Get In Touch
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 3,
                textAlign: 'center',
                color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.7)',
                maxWidth: '600px',
                mx: 'auto',
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.6,
              }}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Feel free to reach out for collaborations, opportunities, or just to say hello!
            </Typography>
          </motion.div>
        </Box>

        {/* Contact Information and Form */}
        <Grid container spacing={4} justifyContent="center" alignItems="flex-start">
          {/* Contact Information */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Box sx={{
                background: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                backdropFilter: 'blur(8px)',
                borderRadius: 4,
                p: 4,
                border: theme.palette.mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.05)'
              }}>
                <Typography
                  variant="h5"
                  gutterBottom
                  sx={{
                    fontWeight: 700,
                    color: theme.palette.mode === 'dark' ? '#fff' : 'primary.main',
                    mb: 2,
                    textAlign: 'center'
                  }}
                >
                  Contact Information
                </Typography>
                
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.text.secondary,
                    mb: 4,
                    textAlign: 'center',
                    fontStyle: 'italic'
                  }}
                >
                  Here's how you can reach out to me
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <EmailIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                    <Box>
                      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}>Email</Typography>
                      <Typography variant="body1" sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>
                        <Link href="mailto:vinays15201718@gmail.com" color="inherit" underline="hover">
                          vinays15201718@gmail.com
                        </Link>
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <PhoneIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                    <Box>
                      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}>Phone</Typography>
                      <Typography variant="body1" sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>
                        <Link href="tel:+919963423160" color="inherit" underline="hover">
                          +91-9963423160
                        </Link>
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <LocationIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                    <Box>
                      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}>Location</Typography>
                      <Typography variant="body1" sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>
                        Hyderabad, Telangana, India
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <SchoolIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                    <Box>
                      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}>Education</Typography>
                      <Typography variant="body1" sx={{ color: theme.palette.text.primary, fontWeight: 600 }}>
                        CMR Engineering College
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Divider sx={{ my: 4, bgcolor: theme.palette.divider }} />

                <Typography variant="h6" sx={{ mb: 2, color: theme.palette.text.primary }}>
                  Best Ways to Contact Me
                </Typography>
                
                <Box sx={{ mb: 3, p: 2, bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)', borderRadius: 2 }}>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 1 }}>
                    📧 <strong>Email:</strong> For professional inquiries and detailed discussions
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 1 }}>
                    💼 <strong>LinkedIn:</strong> For networking and career opportunities
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 1 }}>
                    📱 <strong>Phone:</strong> For urgent matters (please text first)
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                    💻 <strong>GitHub:</strong> For code collaboration and project discussions
                  </Typography>
                </Box>

                <Typography variant="h6" sx={{ mb: 2, color: theme.palette.text.primary }}>
                  Connect with me
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  {socialLinks.map((link, index) => (
                    <Chip
                      key={index}
                      icon={link.icon}
                      label={link.label}
                      component="a"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      clickable
                      sx={{
                        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                        color: link.color,
                        fontWeight: 600,
                        borderRadius: 1,
                        px: 2,
                        py: 1,
                        border: theme.palette.mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid rgba(0, 0, 0, 0.1)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </motion.div>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  background: theme.palette.background.paper,
                  borderRadius: 4,
                  boxShadow: theme.shadows[4],
                  border: theme.palette.mode === 'dark' ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.3s ease',
                  height: '100%',
                  '&:hover': {
                    boxShadow: theme.shadows[8],
                    transform: 'translateY(-5px)'
                  }
                }}
                data-aos="fade-left"
              >
                <Typography
                  variant="h5"
                  gutterBottom
                  sx={{
                    fontWeight: 700,
                    color: theme.palette.mode === 'dark' ? '#fff' : 'primary.main',
                    mb: 4,
                    textAlign: 'center'
                  }}
                >
                  Send Me a Message
                </Typography>

                <form ref={form} onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 1 }}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Name"
                        variant="outlined"
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        error={!!errors.name}
                        helperText={errors.name}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <PersonIcon sx={{ color: theme.palette.mode === 'dark' ? '#fff' : 'rgba(0, 0, 0, 0.54)' }} />
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                            '& fieldset': {
                              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
                            },
                            '&:hover fieldset': {
                              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: theme.palette.primary.main,
                              borderWidth: '1px'
                            },
                          },
                          '& .MuiInputLabel-root': {
                            color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
                          },
                        }}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email"
                        type="email"
                        variant="outlined"
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        error={!!errors.email}
                        helperText={errors.email}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <EmailIcon sx={{ color: theme.palette.mode === 'dark' ? '#fff' : 'rgba(0, 0, 0, 0.54)' }} />
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                            '& fieldset': {
                              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
                            },
                            '&:hover fieldset': {
                              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: theme.palette.primary.main,
                              borderWidth: '1px'
                            },
                          },
                          '& .MuiInputLabel-root': {
                            color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
                          },
                        }}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Subject"
                        variant="outlined"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <SubjectIcon sx={{ color: theme.palette.mode === 'dark' ? '#fff' : 'rgba(0, 0, 0, 0.54)' }} />
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                            '& fieldset': {
                              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
                            },
                            '&:hover fieldset': {
                              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: theme.palette.primary.main,
                              borderWidth: '1px'
                            },
                          },
                          '& .MuiInputLabel-root': {
                            color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
                          },
                        }}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Message"
                        multiline
                        rows={6}
                        variant="outlined"
                        required
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        error={!!errors.message}
                        helperText={errors.message}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
                            '& fieldset': {
                              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
                            },
                            '&:hover fieldset': {
                              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: theme.palette.primary.main,
                              borderWidth: '1px'
                            },
                          },
                          '& .MuiInputLabel-root': {
                            color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
                          },
                        }}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        fullWidth
                        endIcon={!isSubmitting && <SendIcon />}
                        sx={{
                          mt: 2,
                          borderRadius: 2,
                          background: 'linear-gradient(135deg, #3a86ff 0%, #2563eb 100%)',
                          boxShadow: '0 4px 14px 0 rgba(58, 134, 255, 0.3)',
                          fontWeight: 700,
                          fontSize: '1.1rem',
                          textTransform: 'none',
                          py: 1.5,
                          '&:hover': {
                            background: 'linear-gradient(135deg, #60a5fa 0%, #3a86ff 100%)',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 6px 20px 0 rgba(58, 134, 255, 0.4)',
                          },
                          transition: 'all 0.3s ease'
                        }}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <CircularProgress size={24} sx={{ color: '#fff' }} />
                        ) : (
                          'Send Message'
                        )}
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

        {/* Footer */}
        <Box
          sx={{
            mt: 4,
            textAlign: 'center',
            color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
            py: 2,
          }}
          data-aos="fade-up"
        >
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            &copy; {new Date().getFullYear()} Palli Vinay. All rights reserved.
          </Typography>
        </Box>
      </Container>

      {/* Snackbar for form submission feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          sx={{
            width: '100%',
            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 0, 0, 0.8)' : '#fff',
            color: theme.palette.mode === 'dark' ? '#fff' : 'inherit'
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;