import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  InputAdornment,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import CustomImageContainer from '../CustomImageContainer';
import SearchIcon from '@mui/icons-material/Search';

const Banner = ({ setSearchTerm }) => {
  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down('sm'));
  const [isFixed, setIsFixed] = useState(false);
  const [isTop, setIsTop] = useState(120);

  useEffect(() => {
    setIsTop(isSmDown ? 64 : 120);
  }, [isSmDown]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 220) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
    <Box
      sx={{
        backgroundColor: '#fff',
        width: { xs: '100%', md: '90%' },
        py: { xs: 4, md: 6 },
        px: { xs: 2, md: 4 },
        mx: 'auto',
      }}
    >
      <Grid
        container
        spacing={4}
        alignItems="center"
        justifyContent="center"
        sx={{ flexDirection: { xs: 'column-reverse', md: 'row' } }}
      >
        {/* Text Section */}
        <Grid item xs={12} md={6} >
          <Typography
            variant="h4"
            component="h1"
            fontWeight="bold"
            sx={{
              fontSize: { xs: '24px', sm: '28px', md: '36px' },
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            Get Help – Zooomly
          </Typography>
          <Typography
            variant="h4"
            component="h1"
            fontWeight="bold"
            sx={{
              fontSize: { xs: '24px', sm: '28px', md: '36px' },
              textAlign: { xs: 'center', md: 'left' },
              mb: 2,
            }}
          >
           <Box sx={{ color: '#f0a500', display: 'inline'}}>Support </Box>Center
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: { xs: 'center', md: 'left' },
              mb: 3,
              px: { xs: 1, sm: 2, md: 0 },
            }}
          >
            Welcome to the Zooomly Help Centre. If you're a customer,
            restaurant partner, or delivery rider, this is your go-to place for
            fast answers, clear instructions, and quick solutions to any problem
            you might encounter. Choose a section below to get started.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: { xs: 'center', md: 'flex-start' },
            }}
          >
            <Paper
              elevation={3}
              sx={{
                width: '100%',
                maxWidth: '700px',
                overflow: 'hidden',
                position: isFixed ? 'fixed' : 'static',
                zIndex: isFixed ? 999 : 'auto',
                top: isFixed ? isTop : 'auto',
                boxShadow: isFixed ? 30: 0,
                p: isFixed ? 1: 0,
                backgroundColor: '#fff',
              }}
            >
              <TextField
                fullWidth
                placeholder="Search questions, keyword, topics"
                variant="outlined"
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  sx: {
                    backgroundColor: '#EBEBEB',
                    borderRadius: '50px',
                   border: isFixed ? '1px solid #ccc': 'none',
                    color: 'black',
                    '& fieldset': {
                      border: 'none',
                    },
                  },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    height: '56px',
                  },
                }}
              />
            </Paper>
          </Box>
        </Grid>

        {/* Image Section */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: 'flex',
            justifyContent: { xs: 'center', md: 'end'},
            alignItems: 'center',
            mb: { xs: 4, md: 0 },
          }}
        >
          <CustomImageContainer
            src="static/gethelpbanner.png"
            width={isSmDown ? '80%' : '380px'}
          />
        </Grid>
      </Grid>
    </Box>
    </>
  );
};

export default Banner;
