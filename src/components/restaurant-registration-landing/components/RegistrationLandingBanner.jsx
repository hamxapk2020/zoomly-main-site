import React from "react";
import {
  Box,
  Typography,
  Paper,
} from "@mui/material";
import BannerForm from '@/components/restaurant-registration-landing/BannerForm';

const RegistrationLandingBanner = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        py: { xs: 4, md: 6 },
        overflow: "hidden",
        mt: { xs: 0, md: '45px' },
        background: {
          xs: `linear-gradient(90deg, rgba(0,0,0,0.85) 100%, #FFB547 0%)`,
          md: `url('static/banners/registrationbanner.png') center center/cover no-repeat`
        },
        backgroundBlendMode: { xs: 'darken', md: 'darken, normal' },
      }}
    >
      {/* Left: Banner Text */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: { xs: 'center', md: 'flex-start' },
          px: { xs: 2, md: 12 },
          zIndex: 2,
          py: { xs: 4, md: 0 },
          textAlign: { xs: 'center', md: 'left' },
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            color: '#fff',
            mb: 2,
            fontSize: { xs: '2rem', md: '2.8rem' },
            lineHeight: 1.5,
          }}
        >
          Add Your<br />
          Restaurant To <Box component="span" sx={{ color: '#FFB547' }}>Zooomly</Box>
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: '#fff',
            mb: 4,
            fontSize: { xs: 16, md: 18 },
          }}
        >
          Partner with Us to Grow Your Restaurant Business
        </Typography>
      </Box>

      {/* Right: Registration Card */}
      <Paper
        elevation={0}
        sx={{
          flex: 1,
          width: { xs: '90%', sm: '80%', md: 'auto' },
          mx: { xs: 'auto', md: 8 },
          background: 'transparent',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <BannerForm business_name="ZooomlyEatz" />
      </Paper>
    </Box>
  );
};

export default RegistrationLandingBanner;
