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

const NavigationIssues = ({ searchTerm }) => {
   const orderIssues = [
    {
      title: "The map shows the wrong location for my house.",
      description: (
            <>
            Edit your saved address and adjust the location pin manually. If it still shows wrong, report via 
            <Box component="span" sx={{ fontWeight: 'bold' }}> the help centre.</Box> 
            </>
        ),
    },
    {
      title: "The delivery partner is stuck on the map.",
      description: (
            <>
            This may be a temporary GPS glitch. Ask them for an ETA or refresh your app. If there's no movement for a long time, request help.
            </>
        ),
    },
    {
      title: "I can't drop a pin on the right spot.",
      description: (
            <>
            When entering your address, zoom in and drag the map to the correct spot. Tap and hold to drop the pin.
            </>
        ),
    },
    {
      title: "Restaurant location is wrong on the map.",
      description: (
            <>
            Report inaccurate map data under 
            <Box component="span" sx={{ fontWeight: 'bold' }}> help&gt; Incorrect Restaurant Location.  </Box> 
            We'll verify and update it.
            </>
        ),
    },
    {
      title: "The map doesn't load.",
      description: (
            <>
            Check your data connection and location settings. Try closing and reopening the app.
            <Box component="span" sx={{ fontWeight: 'bold' }}> Delivery Partner Safety Concern </Box> 
            in your order help section.
            </>
        ),
    },
    {
      title: "The delivery route is wrong.",
      description: (
            <>
            Delivery partners use real-time GPS systems. If the route is inefficient, they may be manually rerouted by traffic data.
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
    <Box sx={{ maxWidth: {xs:'95%', sm: '80%', md:'70%'}, my: 3, mx: 'auto', backgroundColor:'#F8EEDF', borderRadius: 2, p:{xs:2, md:5} }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', fontSize: '20px' }}>
        Map & Navigation Issues
      </Typography>
      <Typography variant="body2" gutterBottom sx={{ color: 'text.secondary' }}>
        Navigation and Location FAQs:
      </Typography>
      
      <List sx={{ width: '100%', bgcolor: '#fff', borderRadius: 2, mt:2, p:2 }}>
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

export default NavigationIssues;