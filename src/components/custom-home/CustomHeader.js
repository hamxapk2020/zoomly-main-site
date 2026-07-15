import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Box, Link, Button, IconButton, Drawer, Typography, Divider, useMediaQuery } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import AppleIcon from '@mui/icons-material/Apple';
import AndroidIcon from '@mui/icons-material/Android';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { useTheme } from '@mui/material/styles';
import NextLink from 'next/link';
import AuthModal from '../auth';

export default function CustomHeader() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [modalFor, setModalFor] = useState('sign-in');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  

  // Handlers for modal
  const handleOpenAuthModal = (mode) => {
    setModalFor(mode);
    setAuthModalOpen(true);
  };
  const handleCloseAuthModal = () => {
    setAuthModalOpen(false);
    setModalFor('sign-in');
  };

  return (
    <>

    {/* Sidebar Drawer */}
      <Drawer
        anchor="left"
        open={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
        PaperProps={{ sx: { width: 320, bgcolor: 'white', zIndex: (theme) => theme.zIndex.appBar + 2, position: 'fixed', top: 0 } }}
        ModalProps={{
          sx: { zIndex: (theme) => theme.zIndex.appBar + 2 }
        }}
      >
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', p: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box component="nav" sx={{ mt: 1, display: 'flex', flexDirection: 'column'}}>
              <Button 
                onClick={() => handleOpenAuthModal('sign-up')}
                style={{ color: 'black' }}
                sx={{ color: 'black', justifyContent: 'flex-start', textAlign: 'left', fontWeight: 500, fontSize: 16, px: 0, py: 1, borderRadius: 2, '&:hover': { bgcolor: 'white' } }}
                fullWidth
              >
                Signup
              </Button>
              <Button 
                onClick={() => handleOpenAuthModal('sign-in')}
                style={{ color: 'black' }}
                sx={{ color: 'black', justifyContent: 'flex-start', textAlign: 'left', fontWeight: 500, fontSize: 16, px: 0, py: 1, borderRadius: 2, '&:hover': { bgcolor: 'white' } }}
                fullWidth
              >
                Login
              </Button>
            </Box>
            <Box component="nav" sx={{px: 2, display: 'flex', flexDirection: 'column'}}>
              <NextLink href="#" passHref legacyBehavior>
                <a style={{ color: 'black', textDecoration: 'none', fontSize: 16, fontWeight: 500, padding: '8px 0', textAlign: 'left' }}>Create a Business Account</a>
              </NextLink>
              <NextLink href="/restaurant-registration-landing" passHref legacyBehavior>
                <a style={{ color: 'black', textDecoration: 'none', fontSize: 16, fontWeight: 500, padding: '8px 0', textAlign: 'left' }}>Add Your Restaurant</a>
              </NextLink>
              <NextLink href="/deliveryman-registration" passHref legacyBehavior>
                <a style={{ color: 'black', textDecoration: 'none', fontSize: 16, fontWeight: 500, padding: '8px 0', textAlign: 'left' }}>Sign Up to Deliver</a>
              </NextLink>
              <a href="https://zooomly.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'black', textDecoration: 'none', fontSize: 16, fontWeight: 500, padding: '8px 0', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 6 }}>
                Get Zooomly <ArrowOutwardIcon fontSize="small" />
              </a>
            </Box>
          </Box>
          <Box sx={{ pt: 2, borderTop: '1px solid #eee', mt: 3, position: 'relative', top: '-10px' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Box component="img" src="/static/aaaw.png" alt="ZOOOMLYEATZ" sx={{ height: 40, width: 40, borderRadius: 2, bgcolor: 'black', p: 0}} />
              <Typography variant="body2" color="text.primary">
                There's more to love in the app.{' '}
                <Box component="span" sx={{ fontWeight: 700 }}>Zooomlyeatz</Box>
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1 }}>
              <Button fullWidth variant="contained" startIcon={<AppleIcon />} sx={{ bgcolor: 'grey.100', color: 'black', borderRadius: 999, fontWeight: 500, fontSize: 16, py: 1.5, boxShadow: 'none', '&:hover': { bgcolor: 'grey.200' } }}>
                iPhone
              </Button>
              <Button fullWidth variant="contained" startIcon={<AndroidIcon />} sx={{ bgcolor: 'grey.100', color: 'black', borderRadius: 999, fontWeight: 500, fontSize: 16, py: 1.5, boxShadow: 'none', '&:hover': { bgcolor: 'grey.200' } }}>
                Android
              </Button>
            </Box>
          </Box>
        </Box>
      </Drawer>


      <AppBar
        position="fixed"
        elevation={isScrolled ? 4 : 0}
        sx={{
          bgcolor: isScrolled ? 'white' : '#f19d1f',
          color: isScrolled ? 'black' : 'black',
          transition: 'background-color 0.3s',
          boxShadow: isScrolled ? undefined : 'none',
          zIndex: 1000,
        }}
      >
        <Toolbar sx={{ maxWidth: '1280px', mx: 'auto', width: '100%', display: 'flex', justifyContent: 'space-between', px: { xs: 2, md: 4 }, py: { xs: 1, md: 2 } }}>
          {/* Logo */}
          <NextLink href="/" passHref legacyBehavior>
            <Box component="a" display="flex" alignItems="center" height={{ xs: 48, md: 80 }}>
              <Box component="img" src="/static/logo.png" alt="ZOOOMLYEATZ Logo" sx={{ height: { xs: 44, md: 64 }, width: 'auto', objectFit: 'contain' }} />
            </Box>
          </NextLink>

          {/* Right Side Buttons + Hamburger */}
          <Box display="flex" alignItems="center" gap={2}>
            <Button
              variant={isScrolled ? 'outlined' : 'contained'}
              sx={{
                borderRadius: 999,
                px: { xs: 2, md: 3 },
                py: 1,
                fontSize: { xs: 14, md: 16 },
                fontWeight: 500,
                bgcolor: isScrolled ? 'grey.100' : 'white',
                color: 'black',
                border: isScrolled ? '1px solid #e0e0e0' : 'none',
                boxShadow: 'none',
                '&:hover': { bgcolor: isScrolled ? 'grey.200' : 'grey.100' },
              }}
              onClick={() => handleOpenAuthModal('sign-in')}
            >
              Log in
            </Button>
            <Button
              variant={isScrolled ? 'outlined' : 'contained'}
              sx={{
                borderRadius: 999,
                px: { xs: 2, md: 3 },
                py: 1,
                fontSize: { xs: 14, md: 16 },
                fontWeight: 500,
                bgcolor: isScrolled ? 'grey.100' : 'white',
                color: 'black',
                border: isScrolled ? '1px solid #e0e0e0' : 'none',
                boxShadow: 'none',
                '&:hover': { bgcolor: isScrolled ? 'grey.200' : 'grey.100' },
              }}
              onClick={() => handleOpenAuthModal('sign-up')}
            >
              Sign Up
            </Button>
            <IconButton
              onClick={() => setSidebarOpen(true)}
              sx={{ bgcolor: '#cc8c2b', borderRadius: 2, ml: 1, p: 1 }}
            >
              <MenuIcon sx={{ color: 'black', width: 24, height: 24 }} />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Auth Modal */}
      <AuthModal
        open={authModalOpen}
        modalFor={modalFor}
        setModalFor={setModalFor}
        handleClose={handleCloseAuthModal}
      />
    </>
  );
}
