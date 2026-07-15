import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
} from "@mui/material";
import AuthModal from '@/components/auth';

const BottomBanner = () => {
  
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [modalFor, setModalFor] = useState('sign-up');

    // Handlers for modal
  const handleOpenAuthModal = (mode) => {
    setModalFor(mode);
    setAuthModalOpen(true);
  };
  const handleCloseAuthModal = () => {
    setAuthModalOpen(false);
    setModalFor('sign-up');
  };

  return (
    <Box sx={{ bgcolor: '#F6F4EF', pb: 8 }}>
      <Box
        sx={{
          bgcolor: '#EE9C1F',
          py: 8,
          px: 2,
          borderRadius: 2,
          boxShadow: 3,
          maxWidth: { xs: '95%', md: '80%' },
          mx: 'auto',
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontSize: '26px',
            fontWeight: 700,
            textAlign: 'center',
            lineHeight: 1.5
          }}
        >
          Take the Next Step
        </Typography>
        <Typography
          variant="h4"
          sx={{
            fontSize: '26px',
            fontWeight: 700,
            mb: 2,
            textAlign: 'center',
            lineHeight: 1.5
          }}
        >
          Add Your Restaurant to Zooomly Today!
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 1,
            textAlign: 'center',
            maxWidth: { sx: '100%', md: '80%' },
            mx: 'auto',
          }}
        >
          Join hundreds of restaurants already growing their business with
          Zooomly. Gain more customers, keep more profits, and simplify your
          order management with our transparent, easy-to-use platform.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mb: 3,
            fontWeight: 700,
            textAlign: 'center',
            maxWidth: { sx: '100%', md: '80%' },
            mx: 'auto',
          }}
        >
          Sign up today or contact us to learn more about how Zooomly can help
          your restaurant succeed.
        </Typography>

        {/* Black Rounded Button */}
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            variant="contained"
            onClick={() => handleOpenAuthModal('sign-up')}
            sx={{
              bgcolor: 'black',
              color: 'white',
              borderRadius: '30px',
              px: 4,
              py: 1.5,
              '&:hover': {
                bgcolor: '#333',
              },
            }}
          >
            Get Started Now
          </Button>
        </Box>
      </Box>


      <AuthModal
          open={authModalOpen}
          modalFor={modalFor}
          setModalFor={setModalFor}
          handleClose={handleCloseAuthModal}
        />
    </Box>
  );
};

export default BottomBanner;
