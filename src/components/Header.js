import React, { useState, useEffect, useContext } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close,
  Home as HomeIcon,
  Info as InfoIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Star as StarIcon,
  Email as EmailIcon,
  Brightness4 as DarkIcon,
  Brightness7 as LightIcon
} from '@mui/icons-material';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';
import { ColorModeContext } from '../App';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { title: 'Home', to: 'home', icon: <HomeIcon />, offset: -80 },
    { title: 'About', to: 'about', icon: <InfoIcon />, offset: -60 },
    { title: 'Projects', to: 'projects', icon: <WorkIcon />, offset: -40 },
    { title: 'Skills', to: 'skills', icon: <StarIcon />, offset: -40 },
    { title: 'Education', to: 'education', icon: <SchoolIcon />, offset: -40 },
    { title: 'Contact', to: 'contact', icon: <EmailIcon />, offset: -40 }
  ];

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setIsOpen(open);
  };

  const handleSetActive = (to) => {
    setActiveSection(to);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 4 : 0}
        sx={{
          bgcolor: scrolled ? 'background.paper' : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          transition: 'all 0.3s ease',
          py: 1,
          borderBottom: scrolled ? `1px solid ${theme.palette.divider}` : 'none',
          zIndex: theme.zIndex.drawer + 1
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Left: Logo and Name */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {isMobile && (
                <IconButton
                  edge="start"
                  color="inherit"
                  aria-label="menu"
                  onClick={() => setIsOpen(true)}
                  sx={{ mr: 1 }}
                >
                  <MenuIcon />
                </IconButton>
              )}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Typography
                  variant="h6"
                  component="div"
                  sx={{
                    fontWeight: 700,
                    background: 'linear-gradient(90deg, #3a86ff, #8338ec)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline-block',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      transition: 'transform 0.3s ease-in-out'
                    }
                  }}
                >
                  Portfolio
                </Typography>
              </motion.div>
            </Box>

            {/* Center: Navigation (desktop only) */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', flex: 1, justifyContent: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    {navItems.map((item) => (
                      <motion.div
                        key={item.to}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          component={Link}
                          to={item.to}
                          spy={true}
                          smooth={true}
                          duration={500}
                          offset={item.offset}
                          onClick={() => setActiveSection(item.to)}
                          sx={{
                            color: activeSection === item.to ? 'primary.main' : 'text.primary',
                            fontWeight: activeSection === item.to ? 600 : 400,
                            position: 'relative',
                            '&:after': {
                              content: '""',
                              position: 'absolute',
                              width: activeSection === item.to ? '100%' : 0,
                              height: '2px',
                              bottom: 0,
                              left: 0,
                              backgroundColor: 'primary.main',
                              transition: 'width 0.3s ease-in-out'
                            },
                            '&:hover:after': {
                              width: '100%'
                            },
                            transition: 'all 0.3s ease',
                            textTransform: 'none',
                            fontSize: '0.95rem',
                            px: 1.5,
                            py: 1
                          }}
                        >
                          {item.title}
                        </Button>
                      </motion.div>
                    ))}
                  </Box>
                  
                  {/* Theme Toggle Button */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ marginLeft: '8px' }}
                  >
                    <IconButton 
                      sx={{ 
                        color: 'text.primary',
                        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                        '&:hover': {
                          backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)'
                        },
                        transition: 'all 0.3s ease',
                        p: 1.5
                      }}
                      onClick={colorMode.toggleColorMode}
                      color="inherit"
                      aria-label={theme.palette.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                      {theme.palette.mode === 'dark' ? (
                        <LightIcon sx={{ color: '#FFD700' }} />
                      ) : (
                        <DarkIcon sx={{ color: '#333' }} />
                      )}
                    </IconButton>
                  </motion.div>
                </Box>
              </Box>
            )}

            {/* Right: Hire Me button (desktop only) */}
            {!isMobile ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="contact"
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  onSetActive={() => handleSetActive('contact')}
                  style={{ textDecoration: 'none' }}
                >
                  <Button
                    variant="contained"
                    size="medium"
                    sx={{
                      ml: 1,
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      textTransform: 'none',
                      fontWeight: 600,
                      boxShadow: theme.shadows[3],
                      background: 'linear-gradient(135deg, #3a86ff 0%, #2563eb 100%)',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: theme.shadows[6],
                        background: 'linear-gradient(135deg, #60a5fa 0%, #3a86ff 100%)',
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Hire Me
                  </Button>
                </Link>
              </motion.div>
            ) : (
              // Mobile: Menu button
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="end"
                  onClick={() => setIsOpen(true)}
                  sx={{
                    color: 'primary.main',
                    backgroundColor: theme.palette.mode === 'dark'
                      ? 'rgba(255, 255, 255, 0.1)'
                      : 'rgba(0, 0, 0, 0.05)',
                    '&:hover': {
                      backgroundColor: theme.palette.mode === 'dark'
                        ? 'rgba(255, 255, 255, 0.2)'
                        : 'rgba(0, 0, 0, 0.1)',
                    },
                  }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>
      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={isOpen}
        onClose={toggleDrawer(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: '280px',
            boxSizing: 'border-box',
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: theme.palette.background.paper,
            backgroundImage: theme.palette.mode === 'dark' 
              ? 'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05))' 
              : 'none'
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 700, color: 'primary.main' }}>
            Menu
          </Typography>
          <IconButton onClick={toggleDrawer(false)}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 2 }} />
        
        <List sx={{ flexGrow: 1 }}>
          {navItems.map((item) => (
            <ListItem 
              key={item.to} 
              disablePadding 
              sx={{ mb: 1 }}
              onClick={() => {
                setIsOpen(false);
                handleSetActive(item.to);
              }}
            >
              <Button
                component={Link}
                to={item.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={item.offset}
                fullWidth
                startIcon={item.icon}
                sx={{
                  justifyContent: 'flex-start',
                  px: 2,
                  py: 1.5,
                  borderRadius: 1,
                  color: activeSection === item.to ? 'primary.main' : 'text.primary',
                  backgroundColor: activeSection === item.to 
                    ? theme.palette.mode === 'dark' 
                      ? 'rgba(255, 255, 255, 0.1)' 
                      : 'rgba(0, 0, 0, 0.05)'
                    : 'transparent',
                  '&:hover': {
                    backgroundColor: theme.palette.mode === 'dark' 
                      ? 'rgba(255, 255, 255, 0.1)' 
                      : 'rgba(0, 0, 0, 0.05)'
                  },
                  transition: 'all 0.2s ease'
                }}
              >
                {item.title}
              </Button>
            </ListItem>
          ))}
          
          <ListItem disablePadding sx={{ mt: 2, mb: 1 }}>
            <Button
              fullWidth
              variant="contained"
              color="primary"
              component={Link}
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => {
                setIsOpen(false);
                handleSetActive('contact');
              }}
              startIcon={<EmailIcon />}
              sx={{
                py: 1.5,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: 'none',
                boxShadow: theme.shadows[3],
                background: 'linear-gradient(135deg, #3a86ff 0%, #2563eb 100%)',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: theme.shadows[6],
                  background: 'linear-gradient(135deg, #60a5fa 0%, #3a86ff 100%)',
                },
                transition: 'all 0.3s ease'
              }}
            >
              Contact Me
            </Button>
          </ListItem>
          
          <ListItem sx={{ justifyContent: 'center', mt: 2 }}>
            <IconButton 
              onClick={colorMode.toggleColorMode}
              color="inherit"
              aria-label={theme.palette.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              sx={{
                backgroundColor: theme.palette.mode === 'dark' 
                  ? 'rgba(255, 255, 255, 0.1)' 
                  : 'rgba(0, 0, 0, 0.05)',
                '&:hover': {
                  backgroundColor: theme.palette.mode === 'dark' 
                    ? 'rgba(255, 255, 255, 0.2)' 
                    : 'rgba(0, 0, 0, 0.1)'
                },
                transition: 'all 0.3s ease',
                p: 1.5
              }}
            >
              {theme.palette.mode === 'dark' ? (
                <LightIcon sx={{ color: '#FFD700' }} />
              ) : (
                <DarkIcon sx={{ color: '#333' }} />
              )}
            </IconButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default Header;