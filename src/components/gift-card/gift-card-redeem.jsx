import React from 'react';
import {
  Container,
  Typography,
  Box,
  List,
  ListItem,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/system';

const GradientContainer = styled(Container)(({ theme }) => ({
  background: 'linear-gradient(180deg, #000000 0%, #645A4C 100%)',
  padding: theme.spacing(4),
  borderRadius: '12px',
  color: '#fff',
}));

const Highlight = styled('span')({
  color: '#EE9C1F',
});

const Redeem = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box className="Redeem" sx={{ backgroundColor: '#F6F4EF', px: { xs: 2, md: 4 } }}>
      <GradientContainer maxWidth="lg">
        {/* Header */}
        <Box textAlign="center" mb={4}>
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontFamily: 'Poppins',
              fontWeight: 700,
              fontSize: { xs: '28px', md: '38px' },
              lineHeight: { xs: '42px', md: '57px' },
              color: '#FFFFFF',
            }}
          >
            How to <Highlight>Redeem</Highlight> a Zooomly Gift Card
          </Typography>

          <Typography
            sx={{
              fontFamily: 'Poppins',
              fontWeight: 400,
              fontSize: { xs: '16px', md: '19px' },
              lineHeight: { xs: '22px', md: '28px' },
              color: '#FFFFFF',
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            Redeeming your gift card is a breeze. Follow these steps:
          </Typography>
        </Box>

        {/* Divider */}
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)', mb: 4 }} />

        {/* Content */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: { xs: 4, md: 5 },
          }}
        >
          {/* Left: Image */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <img
              src="static/White-Matte.png"
              alt="Gift card"
              style={{
                width: '100%',
                maxWidth: 400,
                height: 'auto',
                borderRadius: 12,
              }}
            />
          </Box>

          {/* Right: Steps */}
          <Box sx={{ flex: 2, p: { xs: 0, md: 2 } }}>
            <Typography
              variant="h5"
              gutterBottom
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 700,
                fontSize: { xs: '24px', md: '33px' },
                lineHeight: { xs: '38px', md: '50px' },
                color: '#FFFFFF',
                mb: 2,
              }}
            >
              Redeem on the app:
            </Typography>

            <List sx={{ listStyleType: 'none', pl: 0 }}>
              {[
                'Open the Zooomly app and log in to your Account (or create a new one).',
                'Go to the Account tab and tap on Gift card.',
                'Enter the unique gift card code you received by email or SMS.',
                'Once entered, the gift card amount will be added to your Zooomly Wallet balance.',
                'When placing an order, you can select your wallet balance as a payment method to cover the full cost or part of it alongside other payment options.',
              ].map((step, index) => {
                const firstSpaceIndex = step.indexOf(' ');
                const firstWord = step.slice(0, firstSpaceIndex);
                const rest = step.slice(firstSpaceIndex + 1);

                return (
                  <ListItem
                    key={index}
                    sx={{
                      display: 'list-item',
                      bgcolor: 'rgba(255, 255, 255, 0.05)',
                      px: 3,
                      py: 2,
                      mb: 2,
                      borderRadius: '30px',
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 400,
                      fontSize: { xs: '15px', sm: '16px', md: '17.5px' },
                      lineHeight: { xs: '26px', md: '31px' },
                    }}
                  >
                    <span style={{ color: '#EE9C1F', fontWeight: 600 }}>{firstWord}</span> {rest}
                  </ListItem>
                );
              })}
            </List>
          </Box>
        </Box>
      </GradientContainer>
    </Box>
  );
};

export default Redeem;
