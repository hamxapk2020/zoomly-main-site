import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import Link from 'next/link';

const Thank = () => {
  return (
    <Box sx={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 6 }}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, textAlign: 'center' }}>
        Thank You!
      </Typography>
      <Typography sx={{ mb: 4, maxWidth: 500, textAlign: 'center' }}>
        Your gift card purchase was successful. The recipient will receive their gift card soon. Thank you for choosing ZoomlyEatz!
      </Typography>
      <Button variant="outlined" color="primary" component={Link} href="/">
        Back to Home
      </Button>
    </Box>
  );
};

export default Thank;
