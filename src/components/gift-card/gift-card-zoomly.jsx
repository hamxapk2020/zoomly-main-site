import React from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import { styled } from "@mui/system";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const SectionWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: "#F6F4EF",
  paddingTop: theme.spacing(6),
  paddingBottom: theme.spacing(6),
}));

const WhiteBox = styled(Paper)(({ theme }) => ({
  backgroundColor: "#FFFFFF",
  borderRadius: "20px",
  padding: theme.spacing(6),
  marginTop: theme.spacing(4),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4),
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    borderRadius: '12px',
  },
}));

const CardBox = styled(Box)(({ theme }) => ({
  textAlign: "start",
  padding: theme.spacing(1),
  width: '33%',
  flexShrink: 0,
  [theme.breakpoints.down('md')]: {
    width: '100%',
    padding: `${theme.spacing(1)} 0`,
    textAlign: 'center',
  },
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    padding: `${theme.spacing(1)} 0`,
    textAlign: 'center',
  },
}));

const CardImage = styled("img")({
  maxWidth: "100%", // fixed typo here
  marginBottom: "10px",
});

const AvailabilityImage = styled("img")(({ theme }) => ({
  width: "100%",
  maxWidth: "500px",
  borderRadius: theme.spacing(1),
}));

const WhyCardGrid = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  gap: theme.spacing(3),
  justifyContent: 'center',
  alignItems: 'stretch',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    gap: theme.spacing(2.5),
    alignItems: 'center',
  },
}));

const WhyCard = styled(Paper)(({ theme }) => ({
  flex: '1 1 0',
  minWidth: 0,
  maxWidth: 340,
  background: '#fff',
  borderRadius: '22px',
  padding: theme.spacing(4, 3, 3, 3),
  display: 'flex',
  flexDirection: 'column',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2, 1.5, 2, 1.5),
    borderRadius: '14px',
    maxWidth: '100%',
  },
}));

const WhyCardImage = styled('img')(({ theme }) => ({
  width: 64,
  height: 64,
  objectFit: 'contain',
  marginBottom: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    width: 48,
    height: 48,
    marginBottom: theme.spacing(1.5),
  },
}));

const WhyCardTitle = styled(Typography)(({ theme }) => ({
  fontFamily: 'Poppins',
  fontWeight: 700,
  fontSize: 18,
  color: '#222',
  marginBottom: theme.spacing(1),
  [theme.breakpoints.down('sm')]: {
    fontSize: 16,
  },
}));

const WhyCardDesc = styled(Typography)(({ theme }) => ({
  fontFamily: 'Poppins',
  fontWeight: 400,
  fontSize: 14,
  color: '#444',
  lineHeight: 1.7,
  [theme.breakpoints.down('sm')]: {
    fontSize: 13,
  },
}));

const GiftCardZoomly = () => {
  return (
    <SectionWrapper>
      <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 2, md: 4 } }}>
        {/* What are Zooomly Gift Cards */}
        <Box mb={6}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: 700,
              fontSize: { xs: '24px', sm: '30px', md: '38px' },
              lineHeight: { xs: '32px', sm: '40px', md: '57px' },
              color: "#000000",
            }}
          >
            What Are <span style={{ color: "#EE9C1F" }}>Zooomly</span> Gift
            Cards?
          </Typography>

          <Typography
            align="center"
            sx={{
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: 400,
              fontSize: { xs: '14px', sm: '15px', md: '16px' },
              lineHeight: { xs: '22px', sm: '24px', md: '28px' },
              color: "#000000",
              maxWidth: { xs: '100%', md: '800px' },
              mx: 'auto',
            }}
          >
            Zooomly Gift Cards are digital vouchers that give recipients credit
            to order meals through the Zooomly app. They are like prepaid dining
            credits that can be used at thousands of local restaurants listed on
            Zooomly.
          </Typography>
        </Box>

        {/* Why choose Zooomly Gift Cards */}
        <WhiteBox elevation={3}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{
              fontFamily: 'Poppins',
              fontWeight: 700,
              fontSize: { xs: '20px', sm: '26px', md: '33px' },
              lineHeight: { xs: '30px', sm: '36px', md: '50px' },
              marginBottom: { xs: '24px', md: '40px' },
              color: '#000',
            }}
          >
            Why choose Zooomly Gift Cards?
          </Typography>
          <WhyCardGrid>
            <WhyCard elevation={0}>
              <WhyCardImage src="static/choose-icon.png" alt="Freedom of choice" />
              <WhyCardTitle>Freedom of choice</WhyCardTitle>
              <WhyCardDesc>The recipient has freedom of choice, as they can pick any restaurant or cuisine available on the app.</WhyCardDesc>
            </WhyCard>
            <WhyCard elevation={0}>
              <WhyCardImage src="static/gift-card-icon.png" alt="Easy to Use" />
              <WhyCardTitle>Easy to Use</WhyCardTitle>
              <WhyCardDesc>The gift cards are easy to use, as they can be redeemable with just a few taps in the app.</WhyCardDesc>
            </WhyCard>
            <WhyCard elevation={0}>
              <WhyCardImage src="static/customize-icon.png" alt="Customizable to your budget" />
              <WhyCardTitle>Customizable to your budget</WhyCardTitle>
              <WhyCardDesc>You can choose a flexible amount, as these cards come with preset values, or you can customize the amount to fit your budget.</WhyCardDesc>
            </WhyCard>
          </WhyCardGrid>
          <Divider sx={{ my: { xs: 3, md: 5 } }} />
          <Box sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: 2, md: 3 },
            alignItems: 'center',
          }}>
            <Box sx={{ flex: '1 1 50%', width: '100%' }}>
              <AvailabilityImage src="static/avaible.png" alt="Available" sx={{ maxWidth: { xs: '90vw', sm: '320px', md: '500px' }, mx: 'auto' }} />
            </Box>
            <Box sx={{ flex: '1 1 50%', width: '100%' }}>
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  fontFamily: "Poppins",
                  fontStyle: "normal",
                  fontWeight: 700,
                  fontSize: { xs: '16px', sm: '22px', md: '33px' },
                  lineHeight: { xs: '26px', sm: '32px', md: '50px' },
                  color: "#000000",
                }}
              >
                Current Availability
              </Typography>

              <List>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Zooomly Gift Cards can only be purchased and redeemed digitally through the Zooomly app."
                    sx={{ '.MuiListItemText-primary': { color: '#222', fontSize: { xs: '12px', sm: '14px', md: '16px' }, fontWeight: 500 } }} 
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="We are actively working to roll out physical gift cards at select partner stores in the near future for even more convenience."
                    sx={{ '.MuiListItemText-primary': { color: '#222', fontSize: { xs: '12px', sm: '14px', md: '16px' }, fontWeight: 500 } }} 
                  />
                </ListItem>
              </List>
            </Box>
          </Box>
        </WhiteBox>
      </Container>
    </SectionWrapper>
  );
};

export default GiftCardZoomly;
