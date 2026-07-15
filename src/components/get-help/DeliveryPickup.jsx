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

const DeliveryPickup = ({ searchTerm }) => {
   const deliveries = [
    {
      title: "My delivery is taking too long.",
      description: (
            <>
            Track your order in real time. Delays may be due to traffic, weather, or kitchen delays. If there's no movement for 15+ minutes, report via 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Order Help &gt; Long Wait Time. </Box> 
            </>
        ),
    },
    {
      title: "The delivery partner can't find my address.",
      description: (
            <>
            Use the in-app chat or call feature to guide the partner. You can also drop a pin in the exact location while ordering.
            </>
        ),
    },
    {
      title: "The order was left at the wrong place.",
      description: (
            <>
            Confirm delivery instructions and report via 
            <Box component="span" sx={{ fontWeight: 'bold' }}> Order Help &gt; Incorrect Drop-off. </Box> 
            Include photos if possible.
            </>
        ),
    },
  ];


  const pickups = [
    {
      title: "The restaurant couldn't find my order.",
      description: (
            <>
            Confirm the restaurant name, branch, and pickup code. Refresh the app or show the order screen to staff.
            </>
        ),
    },
    {
      title: "Can I switch from delivery to pickup?",
      description: (
            <>
            Not after placing the order. Please cancel and place a new one using the correct method.
            </>
        ),
    },
  ];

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


  const [visibleDeliveriesCount, setVisibleDeliveriesCount] = useState(4);

  const deliveryIssueRefs = useRef([]);
  deliveryIssueRefs.current = deliveries.map((_, i) => deliveryIssueRefs.current[i] ?? React.createRef());

  useEffect(() => {
      if (searchTerm) {
        const matchIndex = deliveries.findIndex(issue =>
          issue.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (matchIndex !== -1 && deliveryIssueRefs.current[matchIndex]?.current) {
          deliveryIssueRefs.current[matchIndex].current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }, [searchTerm]);

  const toggleViewMoreDeliveries = () => {
    setVisibleDeliveriesCount((prev) => Math.min(prev + 2, deliveries.length));
  };





  const [visiblePickupCount, setVisiblPickupCount] = useState(4);

  const pickupIssueRefs = useRef([]);
  pickupIssueRefs.current = pickups.map((_, i) => pickupIssueRefs.current[i] ?? React.createRef());

  useEffect(() => {
      if (searchTerm) {
        const matchIndex = pickups.findIndex(issue =>
          issue.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (matchIndex !== -1 && pickupIssueRefs.current[matchIndex]?.current) {
          pickupIssueRefs.current[matchIndex].current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }, [searchTerm]);

  const toggleViewMorePickup = () => {
    setVisiblePickupCount((prev) => Math.min(prev + 2, pickups.length));
  };

  return (
    <Box sx={{ maxWidth: {xs:'95%', sm: '80%', md:'70%'}, my: 3, mx: 'auto', backgroundColor:'#E6F2DE', borderRadius: 2, p:{xs:2, md:5} }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', fontSize: '20px' }}>
        Delivery & Pickup
      </Typography>
      <Typography variant="body2" gutterBottom sx={{ color: 'text.secondary' }}>
        Delivery-Related Queries:
      </Typography>
      
      <List sx={{ width: '100%', bgcolor: '#D4E4C9', borderRadius: 2, mt:2, p:2 }}>
        {deliveries.slice(0, visibleDeliveriesCount).map((issue, index) => (
          <React.Fragment key={index}>
            <ListItem ref={deliveryIssueRefs.current[index]} alignItems="flex-start" sx={{ py: 2 }}>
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
            {index < visibleDeliveriesCount - 1 && index < deliveries.length - 1 && <Divider component="li" />}
          </React.Fragment>
        ))}

        {visibleDeliveriesCount < deliveries.length && (
          <Button
            variant="contained"
            onClick={toggleViewMoreDeliveries}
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


      <Typography variant="body2" gutterBottom sx={{ color: 'text.secondary', mt: 2, }}>
        Pickup-Related Queries:
      </Typography>
      
      <List sx={{ width: '100%', bgcolor: '#D4E4C9', borderRadius: 2, mt:2, p:2 }}>
        {pickups.slice(0, visiblePickupCount).map((issue, index) => (
          <React.Fragment key={index}>
            <ListItem ref={pickupIssueRefs.current[index]} alignItems="flex-start" sx={{ py: 2 }}>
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
            {index < visiblePickupCount - 1 && index < pickups.length - 1 && <Divider component="li" />}
          </React.Fragment>
        ))}

        {visiblePickupCount < pickups.length && (
          <Button
            variant="contained"
            onClick={toggleViewMorePickup}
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

export default DeliveryPickup;