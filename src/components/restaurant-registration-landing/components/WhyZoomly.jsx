import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import CustomImageContainer from "../../CustomImageContainer";

const contentBlocks = [
  {
    title: "Reach More Customers Effortlessly",
    description:
      "Zooomly puts your restaurant in front of a large and growing base of customers actively searching for great food options near them. With our app, you gain exposure to new diners who may have never discovered your restaurant before. This additional visibility translates directly into more orders and more revenue without you having to spend extra on marketing.",
    image: "static/pic1.png",
    imageLeft: true,
  },
  {
    title: "Keep More of Your Earnings",
    description:
      "Unlike many delivery services that take a hefty commission per order, Zooomly offers a transparent flat weekly fee. This means you keep 100% of your sales revenue, giving you the freedom to price your menu competitively and reinvest in your business, if it's upgrading ingredients, hiring staff, or expanding your kitchen.",
    image: "static/pic2.png",
    imageLeft: false,
  },
  {
    title: "Seamless Order Management",
    description:
      "Our platform is designed to simplify your day-to-day operations. From receiving orders to managing delivery or pickup, Zooomly's user-friendly dashboard helps you track orders in real time, update menus instantly, and communicate with delivery partners. This streamlined process reduces errors and keeps your kitchen running smoothly.",
    image: "static/pic3.png",
    imageLeft: true,
  },
  {
    title: "Flexible Delivery Options",
    description:
      "Zooomly understands that every restaurant operates differently. That's why we offer flexible delivery methods. You can use our reliable delivery fleet or your drivers. If you want to maintain full control or outsource deliveries, we support the model that works best for you.",
    image: "static/pic4.png",
    imageLeft: false,
  },
];

const WhyZoomly = () => {
  return (
    <Box sx={{ bgcolor: '#F6F4EF', py: 6, px: 2 }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: '#191919',
          mb: 4,
          textAlign: 'center',
          fontSize: { xs: '1.5rem', md: '2rem' },
        }}
      >
        Why Zooomly?
      </Typography>

      <Box
        sx={{
          borderRadius: 2,
          bgcolor: '#fff',
          p: { xs: 3, md: 6 },
          maxWidth: '1200px',
          mx: 'auto',
          position: 'relative',
        }}
      >
        <Box
        component="img"
        src='static/watermark.png'
        alt='Zooomly'
        sx={{
            width: '100px',
            position: 'absolute',
            right: 20,
            top: 20,
        }}
        />
        {contentBlocks.map((block, index) => (
          <Grid
            container
            spacing={4}
            sx={{ mb: 6, alignItems: 'center', flexDirection: { xs: 'column', md: block.imageLeft ? 'row' : 'row-reverse' } }}
            key={index}
          >
            <Grid item xs={12} md={6}>
              <CustomImageContainer
                src={block.image}
                width="100%"
                alt={block.title}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography
                variant="h5"
                sx={{ fontSize: '20px', lineHeight: 1.5, fontWeight: 700, mb: 2, textAlign: { xs: 'center', md: 'left' } }}
              >
                {block.title}
              </Typography>
              <Typography
                variant="body1"
                sx={{ textAlign: { xs: 'center', md: 'left' } }}
              >
                {block.description}
              </Typography>
            </Grid>
          </Grid>
        ))}
      </Box>
    </Box>
  );
};

export default WhyZoomly;
