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

const Payments = ({ searchTerm }) => {
   const paymentIssues = [
    {
      title: "My card was charged twice.",
      description: (
             <>
             Sometimes, what looks like a double charge is just a temporary hold. One of the charges should drop off automatically. If both stay, head to 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Payments &gt; Duplicate Charge  </Box> 
            in the app and upload a screenshot so we can take a look and help you get a refund.
            </>
        ),
    },
    {
      title: "Why was I charged a cancellation fee?",
      description: (
             <>
             A small fee might apply if your order was canceled after food prep started or a driver was already on the way. If you think it was unfair, request a review under 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Payments &gt; Cancellation. </Box> 
            </>
        ),
    },
    {
      title: "I want to change my payment method.",
      description: (
            <>
            Go to 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Account&gt; Payments  </Box> 
            to add a new payment method. You can also remove old cards and set your preferred one as the default.
            </>
        ),
    },
    {
      title: "Is cash on delivery available?",
      description: (
            <>
            Cash may be offered in some areas. If it's available, the option will appear at checkout automatically.
            </>
        ),
    },
    {
      title: "My payment failed, but the amount was deducted.",
      description: (
            <>
            This is often just a hold that will disappear in a few days if it doesn't, go to 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Payments and </Box> 
            upload proof so we can help.
            </>
        ),
    },
    {
      title: "I was charged more than expected.",
      description: (
            <>
            Check your receipt under the 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Orders </Box> 
            tab for added fees or surge pricing. If something seems off, report it under 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Payments &gt; Unexpected Charge. </Box> 
            </>
        ),
    },
    {
      title: "My promo code didn't work.",
      description: (
            <>
            Promo codes must meet certain conditions. If it didn't apply, visit 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Account&gt; Promotions  </Box> 
            report it, and we'll review your order.
            </>
        ),
    },
    {
      title: "Can I get an invoice?",
      description: (
            <>
            Yes. Go to 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Orders,  </Box> 
            select the one you need, and tap 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Download Receipt.   </Box> 
            </>
        ),
    },
  ];

  const accountIssues = [
    {
      title: "I can't log in",
      description: (
             <>
             Use the
            <Box component="span" sx={{ fontWeight: 'bold' }}> Forgot Password   </Box> 
            on the login screen. Still stuck? Ensure you're using the correct email/phone and not a deactivated account.
            </>
        ),
    },
    {
      title: "My account was suspended.",
      description: (
             <>
             This may happen due to repeated cancellations, policy violations, or fraud detection. Contact support to understand the reason and appeal. 
            </>
        ),
    },
  ];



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

  const [paymentVisibleCount, setPaymentVisibleCount] = useState(4);

  const paymentIssueRefs = useRef([]);
  paymentIssueRefs.current = paymentIssues.map((_, i) => paymentIssueRefs.current[i] ?? React.createRef());

  // Scroll to first match when searchTerm changes
  useEffect(() => {
    if (searchTerm) {
      const matchIndex = paymentIssues.findIndex(issue =>
        issue.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (matchIndex !== -1 && paymentIssueRefs.current[matchIndex]?.current) {
        paymentIssueRefs.current[matchIndex].current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [searchTerm]);

  const PaymenttoggleViewMore = () => {
    setPaymentVisibleCount((prev) => Math.min(prev + 2, paymentIssues.length));
  };



  const [accountVisibleCount, setAccountVisibleCount] = useState(4);

  const accountIssueRefs = useRef([]);
  accountIssueRefs.current = accountIssues.map((_, i) => accountIssueRefs.current[i] ?? React.createRef());

  // Scroll to first match when searchTerm changes
  useEffect(() => {
    if (searchTerm) {
      const matchIndex = accountIssues.findIndex(issue =>
        issue.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (matchIndex !== -1 && accountIssueRefs.current[matchIndex]?.current) {
        accountIssueRefs.current[matchIndex].current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [searchTerm]);

  const AccounttoggleViewMore = () => {
    setAccountVisibleCount((prev) => Math.min(prev + 2, accountIssues.length));
  };

  return (
    <Box sx={{ maxWidth: {xs:'95%', sm: '80%', md:'70%'}, my: 3, mx: 'auto', backgroundColor:'#F3F3F3', borderRadius: 2, p:{xs:2, md:5} }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', fontSize: '20px' }}>
              Payment & Account Help
        </Typography>
        <Typography variant="body2" gutterBottom sx={{ color: 'text.secondary' }}>
            Payment Queries:
        </Typography>
      
      <List sx={{ width: '100%', bgcolor: '#E5E5E5', borderRadius: 2, mt:2, p:2 }}>
        {paymentIssues.slice(0, paymentVisibleCount).map((issue, index) => (
          <React.Fragment key={index}>
           <ListItem ref={paymentIssueRefs.current[index]} alignItems="flex-start" sx={{ py: 2 }}>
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
            {index < paymentVisibleCount - 1 && index < paymentIssues.length - 1 && <Divider component="li" />}
          </React.Fragment>
        ))}

        {paymentVisibleCount < paymentIssues.length && (
          <Button
            variant="contained"
            onClick={PaymenttoggleViewMore}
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


        <Typography variant="body2" gutterBottom sx={{ color: 'text.secondary', mt: 2 }}>
            Account Issues:
        </Typography>
      
      <List sx={{ width: '100%', bgcolor: '#E5E5E5', borderRadius: 2, mt:2, p:2 }}>
        {accountIssues.slice(0, accountVisibleCount).map((issue, index) => (
          <React.Fragment key={index}>
           <ListItem ref={accountIssueRefs.current[index]} alignItems="flex-start" sx={{ py: 2 }}>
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
            {index < accountVisibleCount - 1 && index < accountIssues.length - 1 && <Divider component="li" />}
          </React.Fragment>
        ))}

        {accountVisibleCount < accountIssues.length && (
          <Button
            variant="contained"
            onClick={AccounttoggleViewMore}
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

export default Payments;