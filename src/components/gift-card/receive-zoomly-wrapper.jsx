import React from 'react';
import { Box, Typography, Card, CardMedia, CardContent } from '@mui/material';
import { styled } from '@mui/system';

const ContentCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  width: '100%', // full width on small screens
  maxWidth: 398, // restrict max width
  backgroundColor: 'transparent',
  boxShadow: 'none',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  flex: '1 1 100%', // allow wrapping and responsiveness
}));

const CardImage = styled(CardMedia)({
  width: '100%',
});

const RowCards = () => {
  const cards = [
    {
      title: 'Family members',
      text: 'Surprise parents, siblings, or relatives with a meal on you. This is especially great if they live far away or have busy schedules.',
      img: '/static/receive-fm.png',
    },
    {
      title: 'Friends',
      text: 'Send a lunch treat to celebrate birthdays, holidays or just brighten their day',
      img: '/static/receive-friends.png',
    },
    {
      title: 'Coworkers and teams',
      text: 'Use Zooomly Gift Cards as employee rewards, team lunches, or corporate gifts that boost morale and show appreciation.',
      img: '/static/receive-coworkers.png',
    },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: { xs: 'wrap', md: 'nowrap' },
        justifyContent: 'center',
        gap: { xs: 2, md: 4 },
        px: { xs: 0, md: 2 },
        py: { xs: 3, md: 3 },
        background: '#F6F4EF',
      }}
    >
      {cards.map((card, index) => (
        <ContentCard key={index} sx={{
          borderRadius: 4,
          maxWidth: 370,
          minWidth: { xs: '100%', sm: 260, md: 320 },
          mx: 'auto',
          alignItems: 'center',
          p: 0,
        }}>
          <CardImage
            component="img"
            src={card.img}
            alt={card.title}
            sx={{
              width: '100%',
              objectFit: 'cover',
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
            }}
          />
          <CardContent sx={{ px: 2, pt: 3, pb: 3 }}>
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 700,
                fontSize: { xs: 20, md: 22 },
                lineHeight: '32px',
                color: '#000',
                mb: 1,
              }}
            >
              {card.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontFamily: 'Poppins',
                fontWeight: 400,
                fontSize: { xs: 14, md: 16 },
                lineHeight: '24px',
                color: '#222',
              }}
            >
              {card.text}
            </Typography>
          </CardContent>
        </ContentCard>
      ))}
    </Box>
  );
};

const ReceiveZoomlyWrapper = () => (
  <Box sx={{ bgcolor: '#F6F4EF', py: { xs: 4, md: 8 } }}>
    <Typography
      variant="h4"
      align="center"
      sx={{
        fontFamily: 'Poppins',
        fontWeight: 700,
        fontSize: { xs: 26, md: 32 },
        color: '#000',
        mb: 1,
      }}
    >
      Who Can <Box component="span" sx={{ color: '#F6A623', display: 'inline', fontWeight: 700 }}>Receive Zooomly</Box> Gift Cards?
    </Typography>
    <Typography
      align="center"
      sx={{
        fontFamily: 'Poppins',
        fontWeight: 400,
        fontSize: { xs: 15, md: 15 },
        color: '#222',
        mb: { xs: 3, md: 5 },
        maxWidth: 700,
        mx: 'auto',
      }}
    >
      Zooomly Gift Cards are versatile and thoughtful gifts suitable for many recipients, including:
    </Typography>
    <RowCards />
  </Box>
);

export default ReceiveZoomlyWrapper;
