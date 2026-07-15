import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Button
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const GiftCardFAQ = () => {
  const [expanded, setExpanded] = useState(null);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const faqs = [
    {
      question: "Can I purchase Zooomly Gift Cards for international recipients?",
      answer: "Currently, Zooomly Gift Cards are only valid in the country where the Zooomly app operates. We're exploring international options for the future.",
      panel: "panel1"
    },
    {
      question: "Are there any fees or hidden charges when buying or using gift cards?",
      answer: "No. Zooomly Gift Cards are sold and redeemed at face value with no added fees or surprises.",
      panel: "panel2"
    },
    {
      question: "Can I send a gift card to someone without a Zooomly account?",
      answer: "Yes! The recipient will be prompted to download the app and create an account when redeeming the gift card.",
      panel: "panel3"
    },
    {
      question: "Can Zooomly Gift Cards be used to pay for delivery fees or tips?",
      answer: "Gift cards apply toward the food cost and order subtotal. Delivery fees and tips may need to be paid separately.",
      panel: "panel4"
    },
    {
      question: "How can I check my gift card balance?",
      answer: "Your Zooomly Wallet balance, which includes gift card credits, is visible in the app under Account> Wallet.",
      panel: "panel5"
    },
    {
      question: "What if I lose my gift card code or didn't receive it?",
      answer: "Contact Zooomly Customer Support via the app or email support@zooomly.com. We can resend your code or assist with account recovery.",
      panel: "panel6"
    },
    {
      question: "Can I return or exchange a gift card?",
      answer: "Gift cards are non-refundable and cannot be exchanged for cash.",
      panel: "panel7"
    },
    {
      question: "Will I get a physical gift card in the mail?",
      answer: "Not yet. Currently, Zooomly Gift Cards are digital only. We plan to offer physical cards at retail locations in the future.",
      panel: "panel8"
    }
  ];

  const [visibleCount, setVisibleCount] = useState(4);
  
  const toggleViewMore = () => {
    setVisibleCount((prev) => Math.min(prev + 2, faqs.length));
  };

  return (
    <Box sx={{ 
      py: 5,
      background: '#F6F4EF',
      minHeight: 600,
    }}>
      <Container maxWidth="sm">
        <Typography 
          variant="h4" 
          component="h2" 
          gutterBottom 
          sx={{ 
            textAlign: 'center',
            mb: 2,
            fontWeight: 700,
            fontFamily: 'Poppins',
            fontSize: { xs: 26, md: 32 },
            color: '#000',
            lineHeight: 1.5
          }}
        >
          Zooomly Gift Cards <Box component="span" sx={{ color: '#F6A623', fontWeight: 700, display: 'inline' }}>FAQ</Box>
        </Typography>
        <Typography
          align="center"
          sx={{
            fontFamily: 'Poppins',
            fontWeight: 400,
            fontSize: { xs: 15, md: 18 },
            color: '#222',
            mb: { xs: 3, md: 5 },
            maxWidth: 700,
            mx: 'auto',
          }}
        >
          {/* Optionally add a subtitle here if needed */}
        </Typography>
      </Container>

      <Container maxWidth="md" sx={{ mt: 2 }}>
        <Box sx={{ mb: 4 }}>
          {faqs.slice(0, visibleCount).map((faq, idx) => (
            <Accordion 
              key={faq.panel}
              expanded={expanded === faq.panel}
              onChange={handleChange(faq.panel)}
              sx={{
                mb: 2,
                borderRadius: 3,
                bgcolor: '#fff',
                boxShadow: '0 2px 16px 0 rgba(0,0,0,0.06)',
                border: 'none',
                '&:before': { display: 'none' },
                transition: 'box-shadow 0.2s',
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: expanded === faq.panel ? '#F6A623' : '#000' }} />}
                aria-controls={`${faq.panel}-content`}
                id={`${faq.panel}-header`}
                sx={{
                  backgroundColor: expanded === faq.panel ? '#FFF7ED' : '#fff',
                  minHeight: 64,
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                }}
              >
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    fontWeight: expanded === faq.panel ? 600 : 500,
                    color: expanded === faq.panel ? '#F6A623' : '#000',
                    fontFamily: 'Poppins',
                    fontSize: 16,
                  }}
                >
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  borderBottomLeftRadius: 12,
                  borderBottomRightRadius: 12,
                  bgcolor: '#fff',
                  px: 3,
                  py: 2,
                }}
              >
                {faq.answer ? (
                  <Typography variant="body1" color="text.secondary" sx={{ fontFamily: 'Poppins', fontSize: 16 }}>
                    {faq.answer}
                  </Typography>
                ) : (
                  <Typography variant="body1" color="text.secondary" fontStyle="italic" sx={{ fontFamily: 'Poppins', fontSize: 16 }}>
                    Answer coming soon
                  </Typography>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

        {visibleCount < faqs.length && (
          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Button 
              variant="text" 
              size="large"
              onClick={toggleViewMore}
              sx={{
                color: '#F6A623',
                fontWeight: 500,
                textTransform: 'none',
                fontFamily: 'Poppins',
                fontSize: 16,
                mt: 1,
                mb: 2,
                '&:hover': { bgcolor: 'transparent', color: '#F6A623', textDecoration: 'underline' }
              }}
            >
              View More
            </Button>
          </Box>
        )}
        <Divider sx={{ borderColor: 'rgba(0, 0, 0, 0.18)', my: 2 }} />
      </Container>
    </Box>
  );
};

export default GiftCardFAQ;
