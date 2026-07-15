import React from "react";
import {
  Box,
  Typography,
  Divider,
  Grid,
} from "@mui/material";
import CustomImageContainer from "../../CustomImageContainer";

const steps = [
  {
    icon: "static/icons/phone.png",
    title: "1. Contact Us",
    description: `Reach out to our onboarding team via our website or by phone. 
    We'll guide you through the sign-up process and answer any questions you 
    have about pricing, features, or delivery options.`,
  },
  {
    icon: "static/icons/upload.png",
    title: "2. Upload Your Menu & Details",
    description: `Provide your menu items with descriptions, pricing, and high-quality images. 
    Our team can assist with menu formatting and optimization to ensure your offerings look their best.`,
  },
  {
    icon: "static/icons/delivery.png",
    title: "3. Set Your Delivery Preferences",
    description: `Choose whether to use Zoomly’s delivery network or manage deliveries yourself. 
    We’ll help you configure delivery zones, hours, and any special instructions to ensure smooth operations.`,
  },
  {
    icon: "static/icons/order.png",
    title: "4. Start Accepting Orders",
    description: `Once your restaurant profile is live, orders start coming in! 
    Use the Zooomly dashboard to manage incoming orders, track deliveries, and monitor your sales performance.`,
  },
  {
    icon: "static/icons/grow.png",
    title: "5. Optimize & Grow",
    description: `Use customer insights and analytics from Zooomly to optimize your menu and marketing efforts. 
    Increase promotions, add new dishes, or adjust pricing based on real-time data to boost performance.`,
  },
];

const HowGetStarted = () => {
  return (
    <Box sx={{ bgcolor: '#F6F4EF', py: 4, px: 2 }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: '#191919',
          mb: 1,
          textAlign: 'center',
          lineHeight: 1.5,
          fontSize: { xs: '1.5rem', md: '2rem' },
        }}
      >
        How to Get Started with Zooomly
      </Typography>
      <Typography variant="body1" sx={{ textAlign: 'center', mb: 4 }}>
        Ready to add your restaurant to Zooomly? Follow these simple steps to get set up:
      </Typography>

      <Grid container justifyContent='center' sx={{ gap: 1 }}>
        {steps.map((step, index) => (
          <Grid item xs={12} sm={6} md={2} key={index}>
            <Box
              sx={{
                px: 3,
                py: 4,
                borderRadius: 2,
                backgroundColor: '#fff',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <CustomImageContainer
                src={step.icon}
                width="30px"
                height="30px"
                alt={`Step ${index + 1}`}
              />
              <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 700, mt: 3, mb: 1 }}>
                {step.title}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: '16px', flexGrow: 1 }}>
                {step.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ my: 6, height: '1px', backgroundColor: '#E0E0E0', maxWidth: '1200px', mx: 'auto' }} />
    </Box>
  );
};

export default HowGetStarted;
