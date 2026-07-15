import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Avatar
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';

const GiftCardSupport = () => {
  const contactItems = [
    {
      icon: null,
      text: 'In the app, Go to Help > Gift Cards',
    },
    {
      icon: <EmailIcon sx={{ fontSize: 18 }} />,
      text: 'support@zooomly.com',
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 18 }} />,
      text: '123 456 789 1011',
    }
  ];

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, backgroundColor: '#f8f6f2' }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 5, md: 8 },
          }}
        >
          {/* Left Section */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 700,
                fontSize: { xs: '26px', sm: '32px', md: '38px' },
                lineHeight: { xs: '34px', sm: '40px', md: '48px' },
                mb: 1.5,
                color: '#222',
              }}
            >
              Need{' '}
              <Box component="span" sx={{ color: '#f4a825', fontWeight: 700 }}>Help</Box>{' '}
              With Gift Cards?
            </Typography>

            <Typography
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: { xs: '15px', sm: '17px', md: '19px' },
                color: '#555',
                mb: 4,
                lineHeight: 1.6,
                maxWidth: 420,
              }}
            >
              Our support team is ready to assist if you have questions about purchasing, gifting, or redeeming Zooomly Gift Cards.
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {contactItems.map((item, index) => (
                <Paper
                  key={index}
                  elevation={0}
                  sx={{
                    p: { xs: 1.5, sm: 2 },
                    pl: item.icon ? 2 : 3,
                    borderRadius: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#fff',
                    boxShadow: '0 2px 12px 0 rgba(0,0,0,0.04)',
                    minHeight: 48,
                  }}
                >
                  {item.icon && (
                    <Avatar sx={{ bgcolor: '#000', width: 36, height: 36, mr: 2 }}>
                      {item.icon}
                    </Avatar>
                  )}
                  <Typography
                    variant="body1"
                    sx={{
                      ml: item.icon ? 0 : 0.5,
                      fontFamily: 'Poppins',
                      fontWeight: 600,
                      fontSize: { xs: '15px', sm: '16px' },
                      color: '#222',
                      wordBreak: 'break-word',
                    }}
                  >
                    {item.text}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Box>

          {/* Right Image */}
          <Box sx={{ flex: 1, minWidth: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box
              component="img"
              src="/static/support.png"
              alt="Support team"
              sx={{
                width: { xs: '100%', md: '420px' },
                maxWidth: '100%',
                height: { xs: 180, sm: 240, md: 280 },
                borderRadius: '20px',
                objectFit: 'cover',
                boxShadow: '0 4px 24px 0 rgba(0,0,0,0.07)',
                background: '#eee',
                display: 'block',
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default GiftCardSupport;
