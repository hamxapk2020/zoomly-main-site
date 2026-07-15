import { Typography, Box } from '@mui/material'

const DeliveryManBanner = ({ configData }) => {
    return (
        <Box
            sx={{
                position: 'relative',
                width: '100%',
                mt: {xs: 8, md: 14},
                overflow: 'hidden',
            }}
        >
            <Box
                component="img"
                src="static/banners/registrationbanner.png" // Replace with your actual path
                alt="Deliveryman Registration Banner"
                sx={{
                    width: '100%',
                    height: { xs: '200px', md: '400px' },
                    objectFit: 'cover',
                }}
            />
            <Typography
                variant="h4"
                sx={{
                    position: 'absolute',
                    width: '100%',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontWeight: '600',
                    fontSize: { xs: '18px', md: '26px' },
                    color: 'white',
                    textShadow: '0 2px 4px rgba(0,0,0,0.6)',
                    textAlign: 'center',
                    px: 2,
                }}
            >
                Deliveryman Registration Application
            </Typography>
        </Box>
    )
}

export default DeliveryManBanner;
