import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  useTheme,
  useMediaQuery,
  Chip,
  Button,
  TextField,
  InputAdornment,
  Skeleton,
  Alert,
  Fade,
  Zoom
} from '@mui/material';
import { GitHub, Search, FilterList, ViewModule, ViewList } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCardEnhanced from './ProjectCardEnhanced';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Enhanced project data with additional metadata
const projectsData = [
  {
    id: 1,
    title: 'Blog Writing Platform',
    description: 'A secure blog website with user authentication using a database-backed system. Implemented email notifications and a structured content management system.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'SQL', 'Node.js'],
    image: process.env.PUBLIC_URL + '/projects/project1.png',
    githubLink: 'https://github.com/vinayj16/BlockBlog_Website',
    liveLink: 'https://blockblog-website.onrender.com/home/home.html',
    tags: ['Web', 'Backend', 'Database'],
    featured: true,
    status: 'completed',
    year: 2024
  },
  {
    id: 2,
    title: 'UI/UX Design Website',
    description: 'Designed and developed an interactive website showcasing modern UI/UX designs. Implemented animations, responsive layouts, and case studies for enhanced user experience.',
    technologies: ['Figma', 'HTML', 'CSS', 'JavaScript', 'React'],
    image: process.env.PUBLIC_URL + '/projects/project2.png',
    githubLink: 'https://github.com/vinayj16/uiux-portfolio',
    liveLink: 'https://uiux-design-showcase.netlify.app',
    tags: ['UI/UX', 'Frontend', 'Design'],
    featured: false,
    status: 'completed',
    year: 2024
  },
  {
    id: 3,
    title: 'Gemini API Chatbot',
    description: 'Built an AI chatbot using Gemini API for real-time responses and user support. Integrated the chatbot for instant recommendations and Q&A support.',
    technologies: ['JavaScript', 'Gemini API', 'HTML', 'CSS', 'React'],
    image: process.env.PUBLIC_URL + '/projects/project3.png',
    githubLink: 'https://github.com/vinayj16/gemini-chatbot',
    liveLink: 'https://gemini-chatbot-demo.netlify.app',
    tags: ['AI', 'API', 'Chatbot'],
    featured: true,
    status: 'completed',
    year: 2024
  },
  {
    id: 4,
    title: 'Peer Teach Platform',
    description: 'A collaborative skill-sharing platform where users can connect, teach, and learn from each other with features like real-time bookings, profile showcasing, and direct peer-to-peer interaction.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn-ui', 'React Router', 'ESLint'],
    image: process.env.PUBLIC_URL + '/projects/project4.png',
    githubLink: 'https://github.com/vinayj16/peer-teach-platform',
    liveLink: 'https://peer-teach-platform.onrender.com/',
    tags: ['Web', 'Full Stack', 'Education', 'React', 'TypeScript'],
    featured: true,
    status: 'completed',
    year: 2024
  },
  {
    id: 5,
    title: 'CulinaryDelights',
    description: 'An immersive web experience for fine dining enthusiasts featuring online ordering, chef showcases, immersive dining visuals, loyalty programs, and reservations.',
    technologies: ['Vue 3', 'Vite', 'Node.js', 'TailwindCSS', 'SSR', 'WebGL'],
    image: process.env.PUBLIC_URL + '/projects/project5.png',
    githubLink: 'https://github.com/vinayj16/culinarydelights',
    liveLink: 'https://culinary-delights-7ubq.vercel.app/',
    tags: ['Web', 'Vue', 'SSR', '3D', 'E-commerce'],
    featured: false,
    status: 'completed',
    year: 2024
  },
  {
    id: 6,
    title: 'Browser Monitor - AI-Powered Content Filter Extension',
    description: 'A Chrome extension that helps monitor and block harmful, explicit, or unauthorized content on social media and across the web in real time. Features real-time detection of harmful keywords, blocks unauthorized searches with Safe Search redirection, content scanning on every page load, user alerts for violations, and modular structure for future AI/NLP & image moderation integration.',
    technologies: ['JavaScript ES6', 'Chrome Extension API', 'Manifest V3', 'HTML/CSS', 'Declarative Net Request API'],
    image: process.env.PUBLIC_URL + '/projects/project6.png',
    githubLink: 'https://github.com/vinayj16/browser-monitor',
    liveLink: null,
    tags: ['Extension', 'AI', 'Security', 'Chrome', 'Content Filter'],
    featured: true,
    status: 'completed',
    year: 2024
  },
  {
    id: 7,
    title: 'IRCTC Booking Platform - Rail Yatri Connect',
    description: 'A comprehensive railway booking platform built with React, TypeScript, Express.js, and MongoDB. Features train search & booking, PNR status checking, live train tracking, Tatkal booking, scheduled booking automation, ticket transfer, Stripe payment integration, and AI chatbot assistance using Perplexity AI.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Stripe', 'Perplexity AI'],
    image: process.env.PUBLIC_URL + '/projects/project7.png',
    githubLink: 'https://github.com/vinayj16/Rail-Yatri-Connect',
    liveLink: 'https://rail-yatri-connect.onrender.com/',
    tags: ['Web', 'Full Stack', 'TypeScript', 'AI', 'E-commerce', 'Backend'],
    featured: true,
    status: 'completed',
    year: 2024
  },
  {
    id: 8,
    title: 'PromptPad - AI-Powered Word Processor',
    description: 'A modern, intelligent word processor built with React and Node.js, inspired by MS Word. Features advanced AI writing assistance using Gemini & OpenAI for real-time content generation, rewriting, summarization, and analysis. Includes Microsoft Word-style ribbon UI, document management, export options, writing analytics, templates, and AI sidebar for ChatGPT-style assistance.',
    technologies: ['React', 'Node.js', 'Material-UI', 'OpenAI API', 'Gemini API', 'MongoDB', 'Draft.js', 'Express'],
    image: process.env.PUBLIC_URL + '/projects/project8.png',
    githubLink: 'https://github.com/vinayj16/PromptPad',
    liveLink: 'https://promptpad.onrender.com/',
    tags: ['Web', 'AI', 'Full Stack', 'Productivity', 'Word Processor', 'React'],
    featured: true,
    status: 'completed',
    year: 2024
  },
  {
    id: 9,
    title: 'Multi-Language Code Editor App',
    description: 'A modern, elegant, and fully functional web-based code editor supporting multiple programming languages including JavaScript, Python, Java, C, C++, TypeScript, C#, PHP, Ruby, Go, Swift, Kotlin, and Rust. Features Monaco Editor integration with VSCode themes, code execution via Piston API, input handling, output panel with complexity analysis, code sharing, download functionality, history panel, and full accessibility support.',
    technologies: ['React', 'Chakra UI', 'Monaco Editor', 'Piston API', 'Vite', 'file-saver'],
    image: process.env.PUBLIC_URL + '/projects/project9.png',
    githubLink: 'https://github.com/vinayj16/Multi-language-compiler',
    liveLink: 'https://multi-language-compiler-alpha.vercel.app/',
    tags: ['Web', 'Code Editor', 'React', 'Multi-Language', 'Compiler', 'Tools'],
    featured: true,
    status: 'completed',
    year: 2024
  },
  {
    id: 10,
    title: 'GENIQ - AI-Powered Interview Preparation Platform',
    description: 'Transform your interview preparation with AI-powered insights and comprehensive practice tools. Features AI-powered code analysis with Gemini AI, smart hints, resume optimization, personalized interview questions, LeetCode-style coding problems, MCQ tests, mock interviews, system design learning, progress tracking with analytics, streak monitoring, company-specific preparation, and role-based customization.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS', 'Google Gemini AI', 'Radix UI', 'React Query'],
    image: process.env.PUBLIC_URL + '/projects/project10.png',
    githubLink: 'https://github.com/vinayj16/GENIQ',
    liveLink: 'https://geniq-ou4a.onrender.com/',
    tags: ['Web', 'AI', 'Interview Prep', 'Full Stack', 'TypeScript', 'Education', 'Career'],
    featured: true,
    status: 'completed',
    year: 2024
  }
];

const ProjectsEnhanced = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [visibleProjects, setVisibleProjects] = useState(isMobile ? 6 : 9);
  const [loading, setLoading] = useState(true);
  const [expandedProject, setExpandedProject] = useState(null);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
    
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Get all unique tags from projects
  const allTags = useMemo(() => {
    const tags = ['All', ...new Set(projectsData.flatMap(project => project.tags))];
    return tags.sort();
  }, []);

  // Filter and search projects
  const filteredProjects = useMemo(() => {
    let filtered = projectsData;

    // Filter by tag
    if (selectedTag !== 'All') {
      filtered = filtered.filter(project => project.tags.includes(selectedTag));
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query)) ||
        project.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [selectedTag, searchQuery]);

  // Load more projects
  const loadMoreProjects = () => {
    setVisibleProjects(prev => Math.min(prev + (isMobile ? 6 : 9), filteredProjects.length));
  };

  // Toggle project expansion
  const toggleExpand = (projectId) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  // Reset visible projects when filters change
  useEffect(() => {
    setVisibleProjects(isMobile ? 6 : 9);
  }, [selectedTag, searchQuery, isMobile]);

  if (loading) {
    return (
      <Box
        id="projects"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f9f9f9',
          minHeight: '100vh'
        }}
      >
        <Container maxWidth="lg">
          <Skeleton variant="text" width="300px" height={60} sx={{ mx: 'auto', mb: 2 }} />
          <Skeleton variant="text" width="600px" height={30} sx={{ mx: 'auto', mb: 4 }} />
          <Grid container spacing={4}>
            {[...Array(6)].map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: theme.palette.mode === 'dark' ? '#0a0a0a' : '#f9f9f9',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh'
      }}
    >
      <Container maxWidth="lg">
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
            My Projects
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
            Showcasing my technical skills through real-world applications and creative solutions
          </Typography>
        </motion.div>

        {/* Search and Filters */}
        <Box sx={{ mb: 4 }}>
          {/* Search Bar */}
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
            <TextField
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{
                maxWidth: '400px',
                width: '100%',
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)',
                }
              }}
            />
          </Box>

          {/* Tags Filter */}
          <Box sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 1,
            mb: 3,
          }}>
            <Chip
              icon={<FilterList />}
              label="Filter"
              color="primary"
              sx={{ mr: 1 }}
            />
            {allTags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                color={selectedTag === tag ? 'primary' : 'default'}
                onClick={() => setSelectedTag(tag)}
                sx={{ 
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                  }
                }}
              />
            ))}
          </Box>

          {/* View Mode Toggle */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <Button
              variant={viewMode === 'grid' ? 'contained' : 'outlined'}
              startIcon={<ViewModule />}
              onClick={() => setViewMode('grid')}
              sx={{ mr: 1 }}
            >
              Grid
            </Button>
            <Button
              variant={viewMode === 'list' ? 'contained' : 'outlined'}
              startIcon={<ViewList />}
              onClick={() => setViewMode('list')}
            >
              List
            </Button>
          </Box>
        </Box>

        {/* Results Info */}
        {searchQuery && (
          <Fade in={true}>
            <Alert 
              severity="info" 
              sx={{ mb: 3, borderRadius: 2 }}
            >
              Found {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} matching "{searchQuery}"
            </Alert>
          </Fade>
        )}

        {/* Projects Grid */}
        <AnimatePresence>
          <Grid container spacing={4} sx={{ mb: 6 }}>
            {filteredProjects.slice(0, visibleProjects).map((project, index) => (
              <Grid 
                item 
                xs={12} 
                sm={viewMode === 'list' ? 12 : 6} 
                md={viewMode === 'list' ? 12 : 4} 
                key={project.id} 
                sx={{ display: 'flex' }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  style={{ width: '100%' }}
                  layout
                >
                  <ProjectCardEnhanced
                    project={project}
                    expanded={expandedProject === project.id}
                    onExpand={() => toggleExpand(project.id)}
                    viewMode={viewMode}
                  />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </AnimatePresence>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <Zoom in={true}>
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                No projects found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Try adjusting your search or filter criteria
              </Typography>
              <Button
                variant="outlined"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag('All');
                }}
                sx={{ mt: 2 }}
              >
                Clear Filters
              </Button>
            </Box>
          </Zoom>
        )}

        {/* Load More Button */}
        {visibleProjects < filteredProjects.length && (
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outlined"
                color="primary"
                onClick={loadMoreProjects}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderWidth: 2,
                  '&:hover': {
                    borderWidth: 2,
                    bgcolor: theme.palette.mode === 'dark'
                      ? 'rgba(255, 255, 255, 0.08)'
                      : 'rgba(0, 0, 0, 0.04)'
                  }
                }}
              >
                Load More Projects ({filteredProjects.length - visibleProjects} remaining)
              </Button>
            </motion.div>
          </Box>
        )}

        {/* View All on GitHub Button */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="contained"
              color="primary"
              size="large"
              href="https://github.com/vinayj16"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: theme.shadows[4],
                '&:hover': {
                  boxShadow: theme.shadows[8],
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
              startIcon={<GitHub />}
            >
              View All on GitHub
            </Button>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default ProjectsEnhanced;