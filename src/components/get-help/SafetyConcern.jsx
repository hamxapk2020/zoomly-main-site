import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
  Divider
} from '@mui/material';

const SafetyConcerns = ({ searchTerm }) => {
  const orderIssues = [
    {
      title: "I felt unsafe during delivery.",
      description: (
        <>
          Safety is our top priority. Under help&gt; Report Safety Issue, you can report any inappropriate behavior or unsafe actions from riders.
        </>
      ),
    },
    {
      title: "The restaurant was unhygienic.",
      description: (
        <>
          Report immediately with photo evidence (if possible). We review every hygiene concern seriously to maintain high standards.
        </>
      ),
    },
    {
      title: "The delivery person was not wearing a mask or gloves.",
      description: (
        <>
          If you notice a lack of basic safety protocol, raise a flag under
          <Box component="span" sx={{ fontWeight: 'bold' }}> Delivery Partner Safety Concern </Box>
          in your order help section.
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
    <Box sx={{ maxWidth: { xs: '95%', sm: '80%', md: '70%' }, my: 3, mx: 'auto', backgroundColor: '#F8EEDF', borderRadius: 2, p: { xs: 2, md: 5 } }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', fontSize: '20px' }}>
        Safety Concerns
      </Typography>

      <List sx={{ width: '100%', bgcolor: '#fff', borderRadius: 2, mt: 2, p: 2 }}>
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

export default SafetyConcerns;
