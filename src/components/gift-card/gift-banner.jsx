import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Paper,
} from "@mui/material";
import { styled } from "@mui/system";

// === Styled Components ===

const SectionWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: "#EE9C1F",
  paddingTop: theme.spacing(10),
  paddingBottom: theme.spacing(10),
  [theme.breakpoints.down("md")]: {
    paddingTop: theme.spacing(6),
    paddingBottom: theme.spacing(6),
  },
  [theme.breakpoints.down("sm")]: {
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(3),
  },
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
  paddingRight: theme.spacing(4),
  [theme.breakpoints.down("md")]: {
    paddingRight: 0,
    paddingBottom: theme.spacing(4),
  },
}));

const HighlightBox = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  padding: theme.spacing(1, 4),
  borderRadius: "50px",
  marginBottom: theme.spacing(3),
  display: "inline-block",
  fontWeight: 600,
  boxShadow: 'none',
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(0.5, 2),
    fontSize: 12,
  },
}));

const Title = styled(Typography)(({ theme }) => ({
  fontSize: 48,
  fontWeight: 700,
  fontFamily: "Poppins, sans-serif",
  lineHeight: "64px",
  marginBottom: theme.spacing(2),
  [theme.breakpoints.down("md")]: {
    fontSize: 36,
    lineHeight: "44px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 24,
    lineHeight: "32px",
  },
}));

const Description = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  fontFamily: "Poppins, sans-serif",
  fontSize: 18,
  lineHeight: "30px",
  [theme.breakpoints.down("md")]: {
    fontSize: 16,
    lineHeight: "26px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 14,
    lineHeight: "22px",
  },
}));

const GiftButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#000",
  color: "#fff",
  padding: "12px 32px",
  borderRadius: "25px",
  fontFamily: "Poppins, sans-serif",
  fontSize: 16,
  textTransform: "none",
  boxShadow: 'none',
  marginTop: theme.spacing(2),
  '&:hover': {
    backgroundColor: "#333",
  },
  [theme.breakpoints.down("sm")]: {
    width: '100%',
    padding: '10px 0',
    fontSize: 15,
  },
}));

const ImageWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: 0,
  [theme.breakpoints.down("md")]: {
    marginTop: theme.spacing(2),
  },
}));

const CardImage = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "auto",
  borderRadius: "24px",
  [theme.breakpoints.down("md")]: {
    maxWidth: '340px',
    borderRadius: '18px',
  },
  [theme.breakpoints.down("sm")]: {
    maxWidth: '90vw',
    borderRadius: '14px',
  },
}));

// === Main Component ===

const GiftBanner = () => {
  return (
    <SectionWrapper>
      <Container maxWidth="xl" sx={{ width: { xs: '100%', lg: '85%' }, mx: 'auto' }}>
        <Grid container alignItems="center" spacing={3}>
          {/* Left Column */}
          <Grid item xs={12} md={6}>
            <ContentWrapper>
              <HighlightBox elevation={0}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "Poppins, sans-serif",
                    textTransform: "none",
                    color: "#000",
                    fontSize: { xs: 12, sm: 14 },
                  }}
                >
                  The Perfect Food Gift Anytime, Anywhere
                </Typography>
              </HighlightBox>
              <Title>
                Zooomly Gift Cards
              </Title>
              <Description>
                Looking for a convenient, thoughtful gift? Zooomly Gift Cards
                let you share delicious meals with your loved ones, colleagues,
                or anyone who enjoys great food without you having the hassle of
                guessing their favorite dish. If it's a birthday, holiday,
                thank-you, or just a spontaneous treat, Zooomly Gift Cards make
                gifting simple, flexible, and personal.
              </Description>
              <GiftButton style={{ color: '#fff' }}>
                Send A Gift
              </GiftButton>
            </ContentWrapper>
          </Grid>
          {/* Right Column: Image */}
          <Grid item xs={12} md={6}>
            <ImageWrapper>
              <CardImage
                component="img"
                src="/static/zoom-gift.png"
                alt="Gift Card"
              />
            </ImageWrapper>
          </Grid>
        </Grid>
      </Container>
    </SectionWrapper>
  );
};

export default GiftBanner;