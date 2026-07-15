import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import Link from 'next/link';

const GiftCard = () => {
  return (
    <Box sx={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 6 }}>
      <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, textAlign: 'center' }}>
        Gift Cards
      </Typography>
      <Typography sx={{ mb: 4, maxWidth: 500, textAlign: 'center' }}>
        Give the gift of delicious food! Purchase a ZoomlyEatz gift card for friends, family, or colleagues and let them enjoy their favorite meals delivered fast.
      </Typography>
      <Button variant="contained" color="primary" size="large" component={Link} href="/thank">
        Buy a Gift
      </Button>
    </Box>
  );
};

export default GiftCard;
