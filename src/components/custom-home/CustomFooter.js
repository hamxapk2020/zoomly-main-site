import React from 'react'
import { Box, Grid, Typography, Link, Divider } from '@mui/material';
import NextLink from 'next/link';

const CustomFooter = ({ configData, onPickupNearMe, onNearbyRestaurants }) => (
  <Box component="footer" sx={{ bgcolor: 'black', color: 'white', px: { xs: 3, md: 6 }, py: 6 }}>
    {/* Top Section */}
    <Box maxWidth="xl" mx="auto">
      <Grid container spacing={4} alignItems="center" justifyContent="space-between">
        {/* Left Column - Logo & App Store */}
        <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Box mb={3}>
            <NextLink href="/" passHref legacyBehavior>
              <Box component="a" sx={{ display: 'inline-block' }}>
                <Box component="img" src="/static/foooters.png" alt="ZOOOMLYEATZ Logo" sx={{ height: 80, mb: 3, mx: { xs: 'auto', md: 0 } }} />
              </Box>
            </NextLink>
            <Box display="flex" justifyContent={{ xs: 'center', md: 'flex-start' }} gap={2}>
              <Box component="img" src="/static/download-on-the-app-store.svg" alt="App Store" sx={{ height: 48 }} />
              <Box component="img" src="/static/Google_Play_Store_badge_EN.svg" alt="Google Play" sx={{ height: 48 }} />
            </Box>
          </Box>
        </Grid>
        {/* Right Column - Navigation */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={4} justifyContent={{ xs: 'center', md: 'flex-end' }}>
            {/* Get Help Menu */}
            <Grid item xs={12} sm={6} md={4}>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                { [
                    { label: 'Get Help', href: '/get-help' },
                    { label: 'Buy gift cards', href: '/gift-card' },
                    { label: 'Add your restaurant', href: '/restaurant-registration-landing' },
                    { label: 'Sign up to deliver', href: '/deliveryman-registration' },
                    { label: 'Save on your first order', href: '#' }
                  ].map((item, idx) => (
                  <Box component="li" key={idx} sx={{ mb: 1 }}>
                    <Link component={NextLink} href={item.href} underline="hover" color="inherit" sx={{ fontSize: 16, fontWeight: 400, lineHeight: '17px' }}>{item.label}</Link>
                  </Box>
                ))}
              </Box>
            </Grid>
            {/* Nearby Menu */}
            <Grid item xs={12} sm={6} md={4}>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                <Box component="li" sx={{ mb: 1 }}>
                  <Link href="#" underline="hover" color="inherit" sx={{ fontSize: 16, fontWeight: 400, lineHeight: '17px' }} onClick={onNearbyRestaurants}>
                    Nearby restaurants
                  </Link>
                </Box>
                <Box component="li" sx={{ mb: 1 }}>
                  <Link href="#" underline="hover" color="inherit" sx={{ fontSize: 16, fontWeight: 400, lineHeight: '17px' }}>View all cities</Link>
                </Box>
                <Box component="li" sx={{ mb: 1 }}>
                  <Link href="#" underline="hover" color="inherit" sx={{ fontSize: 16, fontWeight: 400, lineHeight: '17px' }} onClick={onPickupNearMe}>
                    Pickup near me
                  </Link>
                </Box>
                <Box component="li" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box component="img" src="/static/translate.png" alt="translate" sx={{ height: 16 }} />
                  <Typography variant="body2" sx={{ fontSize: 16, fontWeight: 400, lineHeight: '17px' }}>English</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
    <Divider sx={{ bgcolor: 'grey.800', my: 4 }} />
    {/* Bottom Section */}
    <Box maxWidth="xl" mx="auto">
      <Grid container spacing={2} alignItems="center" justifyContent="space-between">
        {/* Social Icons */}
        <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Box display="flex" justifyContent={{ xs: 'center', md: 'flex-start' }} gap={2}>
            { [
              { icon: 'Facebook', url: 'https://facebook.com' },
              { icon: 'Instagram', url: 'https://instagram.com' },
              { icon: 'Twitter', url: 'https://twitter.com' }
            ].map((item, idx) => (
              <Box
                key={idx}
                component="a"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  bgcolor: 'white',
                  color: 'black',
                  borderRadius: '50%',
                  width: 28,
                  height: 28,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  '&:hover': { opacity: 0.8 }
                }}
              >
                {item.icon === 'Facebook' && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.691v-3.622h3.129V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/></svg>
                )}
                {item.icon === 'Instagram' && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.069 1.646.069 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.069-4.85.069s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608C4.515 2.497 5.782 2.225 7.148 2.163 8.414 2.105 8.794 2.163 12 2.163zm0-2.163C8.741 0 8.332.012 7.052.07 5.771.128 4.659.334 3.678 1.315c-.98.98-1.187 2.092-1.245 3.373C2.012 5.668 2 6.077 2 12c0 5.923.012 6.332.07 7.612.058 1.281.265 2.393 1.245 3.373.98.98 2.092 1.187 3.373 1.245C8.332 23.988 8.741 24 12 24s3.668-.012 4.948-.07c1.281-.058 2.393-.265 3.373-1.245.98-.98 1.187-2.092 1.245-3.373.058-1.28.07-1.689.07-7.612 0-5.923-.012-6.332-.07-7.612-.058-1.281-.265-2.393-1.245-3.373-.98-.98-2.092-1.187-3.373-1.245C15.668.012 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                )}
                {item.icon === 'Twitter' && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557a9.83 9.83 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.564-2.005.974-3.127 1.195a4.916 4.916 0 0 0-8.38 4.482C7.691 8.095 4.066 6.13 1.64 3.161c-.542.929-.856 2.01-.857 3.17 0 2.188 1.115 4.117 2.823 5.254a4.904 4.904 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 0 1 0 21.543a13.94 13.94 0 0 0 7.548 2.209c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.012 10.012 0 0 0 24 4.557z"/></svg>
                )}
              </Box>
            ))}
          </Box>
        </Grid>
        {/* Privacy Links & Text */}
        <Grid item xs={12} md={8}>
          <Box display="flex" flexDirection="column" alignItems={{ xs: 'center', md: 'flex-end' }} textAlign={{ xs: 'center', md: 'right' }} gap={2} sx={{ width: '100%' }}>
            <Box display="flex" flexWrap="wrap" justifyContent={{ xs: 'center', md: 'flex-end' }} gap={2}>
              {[ 'Privacy Policy', 'Terms', 'Pricing', 'Do not sell or share my personal information' ].map((link, idx) => (
                <Link key={idx} href="#" underline="hover" color="inherit" sx={{ fontSize: 16, fontWeight: 400, lineHeight: '17px' }}>{link}</Link>
              ))}
            </Box>
            <Typography variant="body2" sx={{ fontSize: 16, fontWeight: 400, lineHeight: '17px' }}>
              This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply. © 2025
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  </Box>
)

export default CustomFooter
