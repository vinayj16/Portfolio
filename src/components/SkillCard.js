import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Chip, 
  useTheme,
  Collapse,
  IconButton,
  Tooltip
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { ExpandMore, ExpandLess, Info } from '@mui/icons-material';

const SkillCard = ({ category, index }) => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const skillDescriptions = {
    'C': 'Systems programming and competitive programming',
    'C++': 'Object-oriented programming and DSA',
    'Java': 'Enterprise applications and Android development',
    'Python': 'Data science, automation, and backend development',
    'JavaScript': 'Frontend and full-stack web development',
    'HTML': 'Semantic markup and web structure',
    'CSS': 'Responsive design and modern styling',
    'React.js': 'Component-based UI development',
    'Node.js': 'Server-side JavaScript development',
    'Express.js': 'RESTful API development',
    'MySQL': 'Relational database management',
    'PostgreSQL': 'Advanced relational database features',
    'MongoDB': 'NoSQL document database',
    'SQL': 'Database querying and optimization',
    'Git & GitHub': 'Version control and collaboration',
    'Docker': 'Containerization and deployment',
    'VSCode': 'Code editing and debugging',
    'MS Word': 'Document creation and formatting',
    'MS Excel': 'Data analysis and spreadsheet management',
    'PowerPoint': 'Presentation design and delivery',
    'Power BI': 'Business intelligence and data visualization',
    'Postman': 'API testing and documentation',
    'Problem Solving': 'Analytical thinking and algorithm design',
    'Algorithms': 'Efficient problem-solving techniques',
    'Data Structures': 'Optimal data organization methods',
    'UI/UX Design': 'User-centered design principles',
    'Teamwork': 'Collaborative development and communication'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <Card
        sx={{
          height: '100%',
          background: theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)'
            : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 4,
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: category.color,
            boxShadow: `0 8px 32px ${category.color}20`,
            transform: 'translateY(-2px)'
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: `linear-gradient(90deg, ${category.color}, ${theme.palette.secondary.main})`,
            opacity: 0.8
          }
        }}
      >
        <CardContent sx={{ p: 3 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Box sx={{
              p: 1.5,
              borderRadius: '50%',
              bgcolor: `${category.color}15`,
              mr: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {React.cloneElement(category.icon, {
                sx: { color: category.color, fontSize: 24 }
              })}
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: theme.palette.text.primary,
                flex: 1
              }}
            >
              {category.title}
            </Typography>
            <Tooltip title={expanded ? "Show less" : "Show more"}>
              <IconButton
                onClick={handleExpandClick}
                sx={{
                  color: category.color,
                  '&:hover': {
                    bgcolor: `${category.color}10`
                  }
                }}
              >
                {expanded ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            </Tooltip>
          </Box>

          {/* Skills Grid */}
          <Box sx={{ 
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1.5,
            mb: expanded ? 2 : 0
          }}>
            {category.skills.slice(0, expanded ? category.skills.length : 6).map((skill, skillIndex) => (
              <motion.div
                key={skillIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                whileHover={{ scale: 1.05 }}
                onHoverStart={() => setHoveredSkill(skill)}
                onHoverEnd={() => setHoveredSkill(null)}
              >
                <Chip
                  label={skill}
                  sx={{
                    bgcolor: theme.palette.mode === 'dark' 
                      ? 'rgba(255, 255, 255, 0.08)' 
                      : 'rgba(0, 0, 0, 0.04)',
                    color: theme.palette.text.primary,
                    fontWeight: 500,
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 2,
                    px: 1,
                    py: 0.5,
                    fontSize: '0.875rem',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: category.color,
                      color: theme.palette.getContrastText(category.color),
                      borderColor: category.color,
                      transform: 'translateY(-2px)',
                      boxShadow: `0 4px 12px ${category.color}40`
                    }
                  }}
                />
              </motion.div>
            ))}
            
            {!expanded && category.skills.length > 6 && (
              <Chip
                label={`+${category.skills.length - 6} more`}
                onClick={handleExpandClick}
                sx={{
                  bgcolor: `${category.color}15`,
                  color: category.color,
                  fontWeight: 600,
                  cursor: 'pointer',
                  '&:hover': {
                    bgcolor: `${category.color}25`
                  }
                }}
              />
            )}
          </Box>

          {/* Skill Description */}
          <AnimatePresence>
            {hoveredSkill && skillDescriptions[hoveredSkill] && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Box sx={{
                  mt: 2,
                  p: 2,
                  bgcolor: theme.palette.mode === 'dark' 
                    ? 'rgba(255, 255, 255, 0.05)' 
                    : 'rgba(0, 0, 0, 0.03)',
                  borderRadius: 2,
                  border: `1px solid ${category.color}30`
                }}>
                  <Typography variant="body2" sx={{ 
                    color: theme.palette.text.secondary,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                  }}>
                    <Info sx={{ fontSize: 16, color: category.color }} />
                    <strong>{hoveredSkill}:</strong> {skillDescriptions[hoveredSkill]}
                  </Typography>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Additional Info */}
          <Collapse in={expanded}>
            <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                {category.skills.length} skills in this category
              </Typography>
            </Box>
          </Collapse>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SkillCard;