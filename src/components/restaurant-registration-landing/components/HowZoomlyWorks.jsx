import React from "react";
import { Box, Typography, Grid, Paper, Divider } from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import AssignmentIcon from '@mui/icons-material/Assignment';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

const steps = [
  {
    icon: '/static/icons/user-profile-icon.png',
    title: "1. Create Your Restaurant Profile",
    desc: `Sign up with Zooomly by providing your restaurant's basic information, including location, hours of operation, and cuisine type. Upload your whole menu with descriptions, prices, and photos to entice customers. Our onboarding team will guide you through setting everything up quickly and efficiently.`
  },
  {
    icon: '/static/icons/icon-order.png',
    title: "2. Accept Orders Through Our Platform",
    desc: `Once your profile is live, customers can browse your menu on the Zooomly app and website and place orders for delivery or pickup. You will receive instant notifications via our dashboard or mobile app, helping you keep track of incoming orders without any hassle.`
  },
  {
    icon: '/static/icons/icon-delivery.png',
    title: "3. Prepare &/ Deliver",
    desc: `Prepare the orders as usual and choose how you want to deliver. You can use Zooomly's delivery drivers or your own team to ensure timely delivery. Customers can track their orders in real time, enhancing their experience and reducing inquiries.`
  },
  {
    icon: '/static/icons/icon-pay.png',
    title: "4. Get Paid Quickly &/ Transparently",
    desc: `Zooomly processes payments directly to your Account with no commission deductions. Our flat weekly fee ensures you always know your costs upfront. This reliable cash flow lets you focus on growing your restaurant without worrying about delayed or reduced payments.`
  },
];

const HowZoomlyWorks = () => (
  <Box sx={{ width: '100%', position: 'relative', zIndex: 1, bgcolor: '#FFB547', pb: 0 }}>
    {/* Top yellow section */}
    <Box sx={{ bgcolor: '#FFB547', px: 2, pt: { xs: 6, md: 8 }, pb: 0 }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: '#191919',
          textAlign: 'center',
          mb: 1.5,
          fontSize: { xs: 26, md: 36 },
          lineHeight: 1.5,
          fontFamily: 'Poppins, sans-serif',
        }}
      >
        How Zooomly Works for Your Restaurant
      </Typography>
      <Typography
        sx={{
          color: '#191919',
          textAlign: 'center',
          fontSize: { xs: 15, md: 18 },
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 400,
          maxWidth: 700,
          mx: 'auto',
        }}
      >
        Getting started with Zooomly is simple and designed to get your orders flowing quickly. Here's how it works in four easy steps:
      </Typography>
    </Box>
    {/* Overlapping cards on split background */}
    <Box sx={{
      width: '100%',
      position: 'relative',
      mt: { xs: 4, md: 35 },
      zIndex: 2,
      display: 'flex',
      justifyContent: 'center',
      bgcolor: '#F6F4EF',
      pb: { xs: 8, md: 10 },
    }}>
      <Grid container spacing={{ xs: 3, md: 1.5 }} justifyContent="center" alignItems="stretch" sx={{
        mx: 'auto',
        px: { xs: 2, md: 4 },
        pt: { xs: 6, md: 8 },
        pb: { xs: 6, md: 8 },
        position: 'relative',
        zIndex: 2,
      }}>
        {steps.map((step, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Paper
              elevation={0}
              sx={{
                height: '100%',
                borderRadius: 4,
                px: { xs: 3, md: 3 },
                py: 5,
                bgcolor: '#fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                boxShadow: '0 2px 16px 0 rgba(0,0,0,0.04)',
                minHeight: { xs: 260, md: 410 },
                border: 'none',
                transition: 'box-shadow 0.2s',
                mt: { xs: 0, md: -38 },
              }}
            >
              
              <Box
                  sx={{
                    mb: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Box
                    component="img"
                    src={step.icon}
                    alt={step.title}
                    sx={{ width: 40, objectFit: 'contain' }}
                  />
                </Box>


              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: '#191919',
                  mb: 1,
                  fontSize: 20,
                  fontFamily: 'Poppins, sans-serif',
                  lineHeight: 1.5,
                }}
              >
                {step.title.includes('/')
                  ? step.title.split('/').map((part, i) =>
                      i === 1 ? [<br key={i} />, part] : part
                    )
                  : step.title}
              </Typography>
              <Typography
                sx={{
                  color: '#191919',
                  fontSize: 16,
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 400,
                  lineHeight: 1.7,
                }}
              >
                {step.desc}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  </Box>
);

export default HowZoomlyWorks;
