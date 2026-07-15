import React from 'react';
import Carousel from 'react-material-ui-carousel';
import {
  Box,
  Typography,
  Stack,
  useMediaQuery,
  useTheme,
  Grid,
} from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const testimonials = [
  {
    name: 'Adeel Raza',
    date: 'February 10th 2025',
    text: `I was initially skeptical about joining another delivery app, but Zooomly's transparent pricing and excellent support won me. The delivery option flexibility is perfect since we already have our own drivers. Highly recommend for local restaurants wanting to grow.`,
  },
  {
    name: 'Maria Jackson',
    date: 'March 5th 2025',
    text: `Zooomly gave our team the tools to reduce third-party costs and streamline our online orders. The platform is intuitive, and their support team is always available.`,
  },
  {
    name: 'Jonathan Kim',
    date: 'April 1st 2025',
    text: `What sets Zooomly apart is their dedication to helping small businesses grow. Their local-first approach really resonates with us.`,
  },
  {
    name: 'Sara Lee',
    date: 'May 9th 2025',
    text: `Reliable service and a platform that makes sense. Our customers love it, and our margins thank us!`,
  },
];

// Helper to chunk array
const chunkArray = (arr, size) =>
  arr.reduce((acc, _, i) => (i % size === 0 ? [...acc, arr.slice(i, i + size)] : acc), []);

const ZooomlyTestimonialCarousel = () => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('md'));
  const chunkSize = isSmall ? 1 : 2;
  const testimonialChunks = chunkArray(testimonials, chunkSize);

  return (
    <Box sx={{ bgcolor: 'black', color: 'white', py: 10, px: 3 }}>
      <Box maxWidth="lg" mx="auto">
        {/* Heading */}
        <Typography variant="h4" sx={{ fontSize: '26px', lineHeight: 1.5}} align="center" fontWeight="bold" gutterBottom>
          What Restaurant{' '}
          <Box component="span" sx={{ color: '#f59e0b' }}>Owners</Box>{' '}
          Are Saying About <Box component="span" sx={{ color: 'white' }}>Zooomly</Box>
        </Typography>

        <Typography
          variant="body1"
          align="center"
          color="grey.400"
          maxWidth="md"
          mx="auto"
          mt={2}
          mb={6}
        >
          Switching to Zooomly has been a game changer for our café. The flat fee pricing means we finally keep what we earn, and the platform is so easy to use that our staff quickly adapted.
        </Typography>

        <Carousel
          autoPlay={isSmall ? true : false }
          navButtonsAlwaysVisible= {isSmall ? false : true }
          indicators= {isSmall ? true : false }
          animation="slide"
          interval={6000}
          PrevIcon={<NavigateBeforeIcon sx={{ color: '#f59e0b', fontSize: 32 }} />}
          NextIcon={<NavigateNextIcon sx={{ color: '#f59e0b', fontSize: 32 }} />}
        >
          {testimonialChunks.map((chunk, idx) => (
            <Grid container key={idx} alignItems="stretch" justifyContent='center' sx={{ gap: 2}}>
            {chunk.map((item, i) => (
              <Grid item xs={12} md={5} key={i} sx={{ display: 'flex' }}>
                <Box
                  sx={{
                    backgroundColor: '#1e1e1e',
                    borderRadius: 3,
                    p: 4,
                    boxShadow: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                    minHeight: 320,
                  }}
                >
                  <Stack spacing={3} sx={{ flexGrow: 1 }}>
                    <FormatQuoteIcon sx={{ fontSize: 40, color: '#f59e0b' }} />
                    <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
                      {item.text}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center" mt={3}>
                    <Typography variant="subtitle1" sx={{ color: '#f59e0b', fontWeight: 600 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" color="grey.500">
                      {item.date}
                    </Typography>
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>

          ))}
        </Carousel>

      </Box>
    </Box>
  );
};

export default ZooomlyTestimonialCarousel;
