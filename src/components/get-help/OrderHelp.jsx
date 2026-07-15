import React, { useState, useRef, useEffect } from 'react';
import { 
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  List,
  ListItem,
  ListItemText,
  Button,
  ListItemIcon
} from '@mui/material';

const HelpWithOrder = ({ searchTerm }) => {
   const orderIssues = [
    {
      title: "I received the wrong item.",
      description: (
            <>
            It happens. First, check your receipt in the app to confirm what you originally ordered. If the item you received is different, go to 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Orders &gt; Help &gt; Received Wrong Item </Box> 
            to request a refund or a resolution. We'll work to make it right. 
            </>
        ),
    },
    {
      title: "My food is missing items.",
      description: (
            <>
            If your order is missing a side, drink, or even an entire meal, we understand the frustration. Go to your order, tap 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Report an Issue </Box> 
            and then choose 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Item Missing. </Box> 
            This will guide you through the steps for a refund or further assistance.
            </>
        ),
    },
    {
      title: "My order never arrived.",
      description: (
            <>
            Please verify that your delivery address was entered correctly. If the app shows the order as ‘Delivered’ but you haven't received it, report it within 48 hours through 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Order Help &gt; Order Not Received.</Box> 
            We'll investigate and get back to you quickly.
            </>
        ),
    },
    {
      title: "My order was canceled.",
      description: (
            <>
            Orders may be canceled if the restaurant unexpectedly closes, an item becomes unavailable, or no delivery partner is found in time. Don't worry; you'll be automatically refunded, typically within 3–5 business days. You can always reorder or try a different restaurant. 
            </>
        ),
    },
    {
      title: "My food arrived cold.",
      description: (
            <>
            We understand that temperature matters. If your food arrived cold, stale, or poor condition, open the app and go to 
            <Box component="span" sx={{ fontWeight: 'bold' }}>Order Help &gt; Poor Food Quality. </Box> 
            Reporting this helps us follow up with the restaurant and provide compensation if needed.
            </>
        ),
    },
    {
      title: "The restaurant didn't follow special instructions.",
      description: (
            <>
            If you requested “no dairy” or “extra sauce” and it was ignored, you can report this under 
            <Box component="span" sx={{ fontWeight: 'bold' }}>Order Help &gt; Special Instructions Not Followed. </Box> 
            Your customizations are passed to the restaurant exactly as entered; if they didn't follow through, we want to know.
            </>
        ),
    },
    {
      title: "The packaging was broken or unsealed.",
      description: (
            <>
            Food safety is our top priority. If you receive a meal with broken seals, damaged packaging, or signs of tampering, report this immediately via             
            <Box component="span" sx={{ fontWeight: 'bold' }}>Order Help &gt; Packaging Issues. </Box> 
            We take these cases seriously and will address them with our partners.
            </>
        ),
    },
    {
      title: "My order was delivered to the wrong address.",
      description: (
            <>
            If your food was at the wrong place due to a map error or a mistyped address, tap 
            <Box component="span" sx={{ fontWeight: 'bold' }}>Help &gt; Delivered to Wrong Address. </Box> 
            Please double-check the addresses you saved to avoid future issues.
            </>
        ),
    },
    {
      title: "The delivery was extremely late.",
      description: (
            <>
            We monitor delays, but if your order arrives much later than expected, especially when it affects quality or your schedule, let us know. Select
            <Box component="span" sx={{ fontWeight: 'bold' }}>Order Help &gt; Late Delivery  </Box> 
            to request a refund or credit, depending on the circumstances.
            </>
        ),
    },
    {
      title: "I was charged incorrectly.",
      description: (
            <>
            Sometimes billing errors happen, such as a double charge, a wrong fee, or an unexpected total. Go to 
            <Box component="span" sx={{ fontWeight: 'bold' }}>Account&gt; Payments &gt; Report an Issue  </Box> 
            and select the relevant charge. We'll review the issue and adjust your bill if necessary.
            </>
        ),
    },
    {
      title: "I had an allergic reaction due to incorrect meal information.",
      description: (
            <>
            If your food was mislabeled or you were served something you're allergic to despite clear instructions, that's serious. Please report this under 
            <Box component="span" sx={{ fontWeight: 'bold' }}>Order Help &gt; Food Safety Concern  </Box> 
            immediately. We also encourage you to consult medical help if needed.
            </>
        ),
    },
    {
      title: "Only part of my order was delivered.",
      description: (
            <>
            If your delivery arrives but is missing entire bags or meals, even though it was marked as complete, select             
            <Box component="span" sx={{ fontWeight: 'bold' }}>Order Help &gt; Partial Order Received.  </Box> 
            You may be eligible for a partial or full refund.
            </>
        ),
    },
    {
      title: "The driver was unprofessional or rude.",
      description: (
            <>
            We strive to maintain professionalism across all touchpoints. If you experience inappropriate behavior from a delivery partner, please report it under 
            <Box component="span" sx={{ fontWeight: 'bold' }}>Help &gt; Delivery Experience &gt; Report Conduct.</Box> 
            Your feedback helps us maintain respectful service standards.
            </>
        ),
    },
    {
      title: "I want to modify or cancel my order.",
      description: (
            <>
            Once an order is placed, it's processed quickly. However, if you act fast, you may still be able to cancel it. Tap 
            <Box component="span" sx={{ fontWeight: 'bold' }}>Orders &gt; Upcoming &gt; Cancel Order. </Box> 
            If cancellation isn’t available, you may still be eligible for a refund, depending on the situation.
            </>
        ),
    },
    {
      title: "I accidentally ordered from the wrong restaurant.",
      description: (
            <>
             Mistakes happen. If you realize it right away, try canceling the order. If it's too late to cancel, but the order hasn't been prepared yet, reach out through 
            <Box component="span" sx={{ fontWeight: 'bold' }}>Order Help, </Box> 
             and we'll do our best to assist.
            </>
        ),
    },
  ];

   const [visibleCount, setVisibleCount] = useState(4);
 
   const issueRefs = useRef([]);
   issueRefs.current = orderIssues.map((_, i) => issueRefs.current[i] ?? React.createRef());
 
   // Function to highlight matched text
   const getHighlightedText = (text, highlight) => {
     if (!highlight) return text;
 
     const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
     return parts.map((part, i) => (
       <span key={i} style={{
         backgroundColor: part.toLowerCase() === highlight.toLowerCase() ? 'yellow' : 'transparent'
       }}>
         {part}
       </span>
     ));
   };
 
   // Scroll to first match when searchTerm changes
   useEffect(() => {
     if (searchTerm) {
       const matchIndex = orderIssues.findIndex(issue =>
         issue.title.toLowerCase().includes(searchTerm.toLowerCase())
       );
       if (matchIndex !== -1 && issueRefs.current[matchIndex]?.current) {
         issueRefs.current[matchIndex].current.scrollIntoView({ behavior: 'smooth', block: 'center' });
       }
     }
   }, [searchTerm]);
 
   const toggleViewMore = () => {
     setVisibleCount((prev) => Math.min(prev + 2, orderIssues.length));
   };

  return (
    <Box sx={{ maxWidth: {xs:'95%', sm: '80%', md:'70%'}, my: 3, mx: 'auto', backgroundColor:'#E6F2DE', borderRadius: 2, p:{xs:2, md:5} }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', fontSize: '20px' }}>
        Help with an Order
      </Typography>
      <Typography variant="body2" gutterBottom sx={{ color: 'text.secondary' }}>
        Common Order Queries & Solutions:
      </Typography>
      
      <List sx={{ width: '100%', bgcolor: '#D4E4C9', borderRadius: 2, mt:2, p:2 }}>
        {orderIssues.slice(0, visibleCount).map((issue, index) => (
          <React.Fragment key={index}>
            <ListItem ref={issueRefs.current[index]} alignItems="flex-start" sx={{ py: 2 }}>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: '17px', mb: 1 }}>
                    {getHighlightedText(issue.title, searchTerm)}
                  </Typography>
                }
                secondary={issue.description}
                secondaryTypographyProps={{ variant: 'body2', color: '#090E2D' }}
              />
            </ListItem>
            {index < visibleCount - 1 && index < orderIssues.length - 1 && <Divider component="li" />}
          </React.Fragment>
        ))}

        {visibleCount < orderIssues.length && (
          <Button
            variant="contained"
            onClick={toggleViewMore}
            sx={{
              bgcolor: 'black',
              color: 'white',
              borderRadius: '30px',
              m: 2,
              px: 4,
              py: 1.5,
              '&:hover': {
                bgcolor: '#333',
              },
            }}
          >
             View More
          </Button>
        )}
      </List>
      
      
    </Box>
  );
};

export default HelpWithOrder;