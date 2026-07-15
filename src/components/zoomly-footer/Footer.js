import React from 'react'
import { Box, Grid, Typography, Link as MuiLink, Stack } from '@mui/material'
import Image from 'next/image'
import logo from '../assets/images/logo.png'  // <-- Import your logo image here

const Footer = ({
  logoSrc = logo,
  logoAlt = "Zooomlyeatz Logo",
  appStoreLinks = [
    {
      href: "#",
      src: "https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg",
      alt: "Download on the App Store",
    },
    {
      href: "#",
      src: "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg",
      alt: "Get it on Google Play",
    },
  ],
  quickLinks = [
    { label: "Get Help", href: "#" },
    { label: "Buy gift cards", href: "#" },
    { label: "Add your restaurant", href: "#" },
    { label: "Sign up to deliver", href: "#" },
    { label: "Save on your first order", href: "#" },
  ],
  nearbyLinks = [
    { label: "Nearby restaurants", href: "#" },
    { label: "View all cities", href: "#" },
    { label: "Pickup near me", href: "#" },
  ],
  language = { label: "English", href: "#", iconSrc: "/assets/img/translate.png", iconAlt: "Translate Icon" },
  socialLinks = [
    {
      label: "Facebook",
      href: "#",
      icon: (
        <svg width="36" height="36" fill="currentColor" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="36" height="36" fill="#3b5998" rx={6} />
          <path d="M22 12h-3v-2a1 1 0 011-1h2v-3h-3a5 5 0 00-5 5v3h-2v4h2v10h4V16h3l1-4z" fill="#fff" />
        </svg>
      ),
    },
    {
      label: "Twitter",
      href: "#",
      icon: (
        <svg width="36" height="36" fill="currentColor" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="36" height="36" fill="#1da1f2" rx={6} />
          <path d="M27 12a7.6 7.6 0 01-2.18.6 3.8 3.8 0 001.67-2.1 7.6 7.6 0 01-2.4.92 3.8 3.8 0 00-6.48 3.47A10.78 10.78 0 0113 11.6a3.8 3.8 0 001.18 5.07 3.74 3.74 0 01-1.72-.48v.05a3.8 3.8 0 003.05 3.72 3.8 3.8 0 01-1.71.07 3.8 3.8 0 003.55 2.65A7.6 7.6 0 0112 25.2 10.75 10.75 0 0020 27c7.44 0 11.52-6.16 11.52-11.52 0-.18 0-.36-.01-.54A8.27 8.27 0 0027 12z" fill="#fff" />
        </svg>
      ),
    },
  ],
}) => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'black',
        width: '100%',
        userSelect: 'none',
      }}
    >
      <Box
        sx={{
          color: 'white',
          fontSize: '0.875rem',
          py: { xs: 8, sm: 10, md: 12 },
          px: { xs: 2, sm: 5, md: 8 },
          maxWidth: '1280px',
          mx: 'auto',
        }}
      >
        <Grid container spacing={{ xs: 4, md: 6 }}>
          {/* Left side - Logo + App Store badges */}
          <Grid item xs={12} sm={6} md={7} lg={6}>
            <Box mb={5} pb={2}>
              <Image
                src={logoSrc}
                alt={logoAlt}
                width={300}
                height={80}
                style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto' }}
                priority
              />
            </Box>
            <Stack direction="row" spacing={3} pt={4} flexWrap="wrap" alignItems="center">
              {appStoreLinks.map(({ href, src, alt }, idx) => (
                <MuiLink
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ display: 'inline-block', width: 135, height: 40 }}
                  aria-label={alt}
                >
                  <Image src={src} alt={alt} width={135} height={40} style={{ objectFit: 'contain' }} />
                </MuiLink>
              ))}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} sm={3} md={2}>
            <Box display="flex" flexDirection="column" height="100%" justifyContent="start">
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Quick Links
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {quickLinks.map(({ label, href }, i) => (
                  <li key={i} style={{ marginBottom: 10 }}>
                    <MuiLink href={href} underline="hover" color="inherit" sx={{ cursor: 'pointer' }}>
                      {label}
                    </MuiLink>
                  </li>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Nearby & Language */}
          <Grid item xs={6} sm={3} md={3}>
            <Box display="flex" flexDirection="column" justifyContent="space-between" height="100%">
              <Box>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Nearby
                </Typography>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                  {nearbyLinks.map(({ label, href }, i) => (
                    <li key={i} style={{ marginBottom: 10 }}>
                      <MuiLink href={href} underline="hover" color="inherit" sx={{ cursor: 'pointer' }}>
                        {label}
                      </MuiLink>
                    </li>
                  ))}
                  <li>
                    <MuiLink
                      href={language.href}
                      underline="hover"
                      color="inherit"
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        cursor: 'pointer',
                      }}
                      aria-label={`Change language to ${language.label}`}
                    >
                      <Image
                        src={language.iconSrc}
                        alt={language.iconAlt}
                        width={20}
                        height={20}
                        style={{ objectFit: 'contain' }}
                      />
                      {language.label}
                    </MuiLink>
                  </li>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Divider */}
        <Box
          component="hr"
          sx={{
            my: { xs: 8, md: 10 },
            borderColor: 'gray.700',
            borderStyle: 'solid',
            borderWidth: 0.5,
            opacity: 0.6,
          }}
        />

        {/* Bottom social and copyright */}
        <Box
          display="flex"
          flexDirection={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          gap={3}
        >
          <Stack direction="row" spacing={3} id="social-media" aria-label="Social media links">
            {socialLinks.map(({ label, href, icon }, idx) => (
              <MuiLink
                key={idx}
                href={href}
                color="inherit"
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  '&:hover': { color: 'primary.main' },
                  transition: 'color 0.3s ease',
                }}
              >
                {icon}
              </MuiLink>
            ))}
          </Stack>

          <Typography
            variant="body2"
            color="gray.500"
            textAlign={{ xs: 'center', md: 'right' }}
            sx={{ userSelect: 'text' }}
          >
            © {new Date().getFullYear()} Zooomlyeatz. All rights reserved.
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default Footer
