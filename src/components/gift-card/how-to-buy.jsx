import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  styled,
  useTheme,
} from "@mui/material";

// Styled Components
const HowToBuyWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: "#EE9C1F",
  padding: theme.spacing(10, 0, 10),
  textAlign: "center",
}));

const StepsContainer = styled(Box)(({ theme }) => ({
  maxWidth: "1270px",
  margin: "0 auto",
  backgroundColor: theme.palette.background.paper,
  borderRadius: "33px",
  boxShadow: theme.shadows[4],
  padding: theme.spacing(4),
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(3),
    marginTop: theme.spacing(4),
  },
}));

const StepCard = styled(Paper)(({ theme, active }) => ({
  position: "relative",
  marginBottom: theme.spacing(3),
  cursor: "pointer",
  border: "1px solid",
  borderColor: active ? "#EE9C1F" : theme.palette.divider,
  borderRadius: "39px",
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[2],
  padding: theme.spacing(2),
  transition: theme.transitions.create(["border-color", "box-shadow"], {
    duration: theme.transitions.duration.short,
  }),
  "&:hover": {
    borderColor: "#EE9C1F",
    boxShadow: theme.shadows[4],
  },
}));

const StepNumber = styled(Box)(({ theme }) => ({
  position: "absolute",
  left: theme.spacing(-6.9),
  top: theme.spacing(2.5),
  fontSize: theme.typography.pxToRem(14),
  fontWeight: "bold",
  color: "#FFFFFF",
  backgroundColor: "#000000",
  padding: theme.spacing(0.5),
  borderRadius: "50%",
  width: "28px",
  height: "28px",
  textAlign: "center",
  lineHeight: "20px",
  border: "2px solid #000000",
  [theme.breakpoints.down("sm")]: {
    left: theme.spacing(-4.5),
  },
}));

const StepContent = styled(Box)(({ theme, active }) => ({
  overflow: "hidden",
  maxHeight: active ? "500px" : "0",
  transition: theme.transitions.create("max-height", {
    duration: theme.transitions.duration.standard,
  }),
  padding: active ? theme.spacing(2) : "0",
}));

const StepImage = styled("img")(({ theme }) => ({
  width: "100%",
  maxWidth: "400px",
  height: "auto",
  marginTop: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    maxWidth: "100%",
    margin: "0 auto",
  },
}));

const StepTitle = styled(Typography)(({ theme }) => ({
  display: "block",
  fontFamily: "Poppins, sans-serif",
  fontWeight: 600,
  fontSize: "16px",
  lineHeight: "28px",
  borderRadius: "16px",
  padding: theme.spacing(1),
  marginLeft: 0,
  color: "#000",
  border: "none",
  textAlign: "left",
}));

// Main Component
const HowToBuy = () => {
  const [activeStep, setActiveStep] = useState(1);
  const theme = useTheme();

  const steps = [
    { id: 1, title: "Open the Zooomly app on your smartphone or tablet." },
    { id: 2, title: "Tap the 'Gift Cards' icon on the Account section." },
    {
      id: 3,
      title:
        "Choose a gift card amount, starting at $10. You can enter a custom value.",
    },
    {
      id: 4,
      title:
        "Enter the recipient's email address or phone number to send the card.",
    },
    {
      id: 5,
      title:
        "Confirm your purchase and pay securely with a preferred method like PayPal.",
    },
  ];

  const toggleStep = (stepId) => {
    setActiveStep(activeStep === stepId ? null : stepId);
  };

  return (
    <>
      <HowToBuyWrapper>
        <Container>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 700,
              fontSize: "38px",
              lineHeight: "57px",
              color: "#000",
            }}
          >
            How to Buy & Send Zooomly Gift Cards
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 400,
              fontSize: "19px",
              lineHeight: "28px",
              color: "#000",
              mb: 5,
            }}
          >
            Purchasing and gifting Zooomly Gift Cards is fast and secure.
            Here's how:
          </Typography>
        </Container>
      </HowToBuyWrapper>

      <Box sx={{ mt: -10, px: 2, }}>
        <StepsContainer>
          <Box
            display="flex"
            flexDirection={{ xs: "column", md: "row" }}
            alignItems="flex-start"
            justifyContent="space-between"
            gap={4}
            sx={{ backgroundColor: "#FFFFFF", }}
          >
            {/* Left: Step List */}
            <Box flex={1} sx={{ pl: { md: 4 }, pr: 2 }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 700,
                  fontSize: "25px",
                  color: "#000",
                  my: 5,
                }}
              >
                Step-By-Step Guide To Buying
              </Typography>

              <Box
                sx={{
                  borderLeft: { md: "3px solid #EE9C1F", xs: "none" },
                  pl: { md: 5, xs: 0 },
                }}
              >
                {steps.map((step) => (
                  <StepCard
                    key={step.id}
                    active={activeStep === step.id}
                    onClick={() => toggleStep(step.id)}
                  >
                    <StepNumber>{step.id}</StepNumber>
                    <StepTitle variant="h6">
                      {(() => {
                        // Highlight logic for each step, matching the reference image
                        if (step.id === 1) {
                          return <><span style={{color:'#FF9900', fontWeight:700}}>Open the Zooomly</span> app on your smartphone or tablet.</>;
                        }
                        if (step.id === 2) {
                          return <>Tap the <span style={{color:'#FF9900', fontWeight:700}}>'Gift Cards' icon</span> on the Account section and select Gift Cards.</>;
                        }
                        if (step.id === 3) {
                          return <>You can choose a gift card amount, starting at $10 and with <span style={{color:'#FF9900', fontWeight:700}}>options for $25,</span> $50, or $100, or enter a custom value.</>;
                        }
                        if (step.id === 4) {
                          return <>Enter the recipient's <span style={{color:'#FF9900', fontWeight:700}}>email address</span> or mobile phone number where they'll receive the gift card.</>;
                        }
                        if (step.id === 5) {
                          return <><span style={{color:'#FF9900', fontWeight:700}}>Confirm your purchase</span> and pay securely using any accepted payment method, such as a credit/debit card, PayPal, or Apple/Google Pay.</>;
                        }
                        return step.title;
                      })()}
                    </StepTitle>
                    <StepContent active={activeStep === step.id} />
                  </StepCard>
                ))}
              </Box>
            </Box>

            {/* Right: Image */}
            <Box flex={1} textAlign="center">
              <StepImage
                src="static/White-Matte.png"
                alt="Zooomly gift card process"
              />
            </Box>
          </Box>
        </StepsContainer>
      </Box>
    </>
  );
};

export default HowToBuy;
