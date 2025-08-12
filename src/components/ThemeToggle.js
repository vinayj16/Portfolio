import React, { useState, useEffect } from 'react';
import { IconButton, Tooltip, Menu, MenuItem, ListItemIcon, ListItemText, Box } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import { useTheme } from '@mui/material/styles';
import { useThemeContext } from '../context/ThemeContext';

const themeOptions = [
  { id: 'light', label: 'Light', icon: <Brightness7Icon /> },
  { id: 'dark', label: 'Dark', icon: <Brightness4Icon /> },
  { id: 'system', label: 'System', icon: <SettingsBrightnessIcon /> },
];

const ThemeToggle = () => {
  const { mode, isSystemTheme, toggleTheme, setSystemTheme } = useThemeContext();
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [mounted, setMounted] = useState(false);
  const open = Boolean(anchorEl);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleThemeSelect = (themeId) => {
    if (themeId === 'system') {
      setSystemTheme();
    } else if (themeId === 'light' || themeId === 'dark') {
      if (mode !== themeId) {
        toggleTheme();
      }
    }
    handleClose();
  };

  // Don't render anything on the server-side to avoid hydration mismatch
  if (!mounted) {
    return null;
  }

  const currentThemeIcon = isSystemTheme 
    ? <SettingsBrightnessIcon /> 
    : mode === 'dark' 
      ? <Brightness4Icon /> 
      : <Brightness7Icon />;

  const currentThemeLabel = isSystemTheme 
    ? 'System theme' 
    : `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`;

  return (
    <>
      <Tooltip title={currentThemeLabel}>
        <IconButton
          onClick={handleClick}
          color="inherit"
          aria-label="theme toggle"
          aria-controls="theme-menu"
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
          sx={{
            ml: 1,
            color: 'inherit',
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark' 
                ? 'rgba(255, 255, 255, 0.08)' 
                : 'rgba(0, 0, 0, 0.04)',
            },
          }}
        >
          {currentThemeIcon}
        </IconButton>
      </Tooltip>

      <Menu
        id="theme-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 3,
          sx: {
            mt: 1.5,
            minWidth: 180,
            '& .MuiMenuItem-root': {
              py: 1.5,
              px: 2,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {themeOptions.map((option) => {
          const isSelected = (option.id === 'system' && isSystemTheme) || 
                           (option.id === mode && !isSystemTheme);
          
          return (
            <MenuItem
              key={option.id}
              selected={isSelected}
              onClick={() => handleThemeSelect(option.id)}
              dense
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                {React.cloneElement(option.icon, {
                  color: isSelected ? 'primary' : 'inherit',
                  fontSize: 'small',
                })}
              </ListItemIcon>
              <ListItemText 
                primary={option.label} 
                primaryTypographyProps={{
                  variant: 'body2',
                  color: isSelected ? 'primary' : 'text.primary',
                  fontWeight: isSelected ? 600 : 400,
                }}
              />
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};

export default React.memo(ThemeToggle);
