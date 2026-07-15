import React, { useState, useEffect } from 'react'
import CustomHeader from './CustomHeader'
import { Box, Grid, Typography, Button, TextField, Select, MenuItem, InputAdornment, Link } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import { useQuery } from 'react-query';
import { GoogleApi } from '@/hooks/react-query/config/googleApi';
import { useDispatch, useSelector } from 'react-redux';
import { setUserLocationUpdate, setZoneData } from '@/redux/slices/global';
import { useRouter } from 'next/router';
import { toast } from 'react-hot-toast';
import { useGeolocated } from 'react-geolocated';
import Autocomplete from '@mui/material/Autocomplete';
import MapModal from '../landingpage/google-map/MapModal';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/700.css';

const CustomHome = ({ configData, landingPageData }) => {
  const [address, setAddress] = useState('');
  const [location, setLocation] = useState(null);
  const [zoneIdEnabled, setZoneIdEnabled] = useState(false);
  const [geoLocationEnable, setGeoLocationEnable] = useState(false);
  const [placeId, setPlaceId] = useState('');
  const [placeDescription, setPlaceDescription] = useState(undefined);
  const [placeDetailsEnabled, setPlaceDetailsEnabled] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [predictions, setPredictions] = useState([]);
  const [enabled, setEnabled] = useState(false);
  const [openMap, setOpenMap] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const { userLocationUpdate } = useSelector((state) => state.globalSettings);
  const { coords, isGeolocationEnabled } = useGeolocated({
    positionOptions: { enableHighAccuracy: false },
    userDecisionTimeout: 5000,
    isGeolocationEnabled: true,
  });

  // Place details query
  const { data: placeDetails } = useQuery(
    ['placeDetails', placeId],
    async () => GoogleApi.placeApiDetails(placeId),
    { enabled: placeDetailsEnabled }
  );

  useEffect(() => {
    if (placeDetails) {
      setLocation({
        lat: placeDetails?.data?.location?.latitude,
        lng: placeDetails?.data?.location?.longitude,
      });
    }
  }, [placeDetails]);

  // Zone ID query
  const { data: zoneData } = useQuery(
    ['zoneId', location],
    async () => GoogleApi.getZoneId(location),
    {
      enabled: zoneIdEnabled,
      onSuccess: (res) => {
        if (res?.data?.zone_data?.length > 0) {
          toast.success('New location has been set.');
          dispatch(setUserLocationUpdate(!userLocationUpdate));
          dispatch(setZoneData(res?.data?.zone_data));
          localStorage.setItem('zoneid', res?.data?.zone_id);
          localStorage.setItem('location', address);
          localStorage.setItem('currentLatLng', JSON.stringify(location));
          router.push('/home');
        }
      },
      onError: () => toast.error('Location is required.'),
    }
  );

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!address) {
      toast.error('Please enter your delivery address.');
      return;
    }
    setIsFetching(true);
    // Use GoogleApi.placeApiAutocomplete to get placeId
    const places = await GoogleApi.placeApiAutocomplete(address);
    const firstPlace = places?.data?.suggestions?.[0]?.placePrediction;
    if (firstPlace) {
      setPlaceId(firstPlace.placeId);
      setPlaceDescription(
        `${firstPlace.structuredFormat?.mainText?.text}, ${firstPlace.structuredFormat?.secondaryText?.text || ''}`
      );
      setPlaceDetailsEnabled(true);
      setGeoLocationEnable(true);
      setZoneIdEnabled(true);
    } else {
      toast.error('No location found.');
    }
    setIsFetching(false);
  };

  const handleLiveLocation = async () => {
    if (!coords) {
      toast.error('Unable to fetch your location. Please allow location access.');
      return;
    }
    setIsFetching(true);
    const latlng = { lat: coords.latitude, lng: coords.longitude };
    setLocation(latlng);
    // Reverse geocode to get address string
    const geoCode = await GoogleApi.geoCodeApi(latlng);
    const formatted = geoCode?.data?.results?.[0]?.formatted_address;
    if (formatted) {
      setAddress(formatted);
      // Now trigger zone logic
      setZoneIdEnabled(true);
      setGeoLocationEnable(true);
    } else {
      toast.error('Could not resolve your address.');
    }
    setIsFetching(false);
  };

  // Fetch Google Places predictions as user types
  useEffect(() => {
    const fetchPredictions = async () => {
      if (address && enabled) {
        const places = await GoogleApi.placeApiAutocomplete(address);
        const tempData = places?.data?.suggestions?.map((item) => ({
          place_id: item?.placePrediction?.placeId,
          description: `${item?.placePrediction?.structuredFormat?.mainText?.text}, ${item?.placePrediction?.structuredFormat?.secondaryText?.text || ''}`
        })) || [];
        setPredictions(tempData);
      } else {
        setPredictions([]);
      }
    };
    fetchPredictions();
  }, [address, enabled]);

  const handlePickFromMap = () => {
    setOpenMap(true);
  };
  const handleCloseMap = () => {
    setOpenMap(false);
  };
  const handleMapLocationSelect = (latlng, addressStr) => {
    setLocation(latlng);
    setAddress(addressStr);
    setPlaceId('');
    setPlaceDescription(addressStr);
    setPlaceDetailsEnabled(false);
    setGeoLocationEnable(true);
    setZoneIdEnabled(true);
    setOpenMap(false);
  };

  return (
    <Box component="section" sx={{ pt: { xs: 10, md: 12 }, mt: -5, pb: 0, bgcolor: '#f19d1f', transition: 'background-color 0.3s', mb: 4 }} id="banner">
      <Box maxWidth="lg" mx="auto" px={{ xs: 1, sm: 2, md: 3 }}>
        <Grid container spacing={{ xs: 2, md: 3 }} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} lg={8} display="flex" flexDirection="column" alignItems={{ xs: 'center', md: 'flex-start' }} justifyContent="center" sx={{ px: { xs: 0, md: 2 } }}>
            <Typography variant="h1" sx={{ fontSize: { xs: 32, sm: 38, md: 54 }, lineHeight: { xs: '38px', sm: '42px', md: '58px' }, fontWeight: 700, color: 'black', fontFamily: 'Poppins', mb: 1, textAlign: { xs: 'center', md: 'left' }, width: '100%' }}>
              Order On ZoomlyEatz
            </Typography>
            <Typography sx={{ textTransform: 'capitalize', fontSize: { xs: 16, sm: 20, md: 24 }, lineHeight: { xs: '24px', sm: '30px', md: '36px' }, fontWeight: 400, color: 'black', letterSpacing: 0.5, mb: 3, textAlign: { xs: 'center', md: 'left' }, width: '100%' }}>
              Get Your Order In A Zooom
            </Typography>

            {/* Form */}
            <Box component="form"
              display="flex"
              flexDirection={{ xs: 'column', md: 'row' }}
              alignItems={{ xs: 'stretch', md: 'center' }}
              gap={{ xs: 1.5, sm: 2, md: 3 }}
              width="100%"
              onSubmit={handleSearch}
              sx={{ mb: { xs: 1, md: 0 } }}
            >
              {/* Address Input with Autocomplete and Buttons */}
              <Box display="flex" width="100%" alignItems="center" flexDirection={{ xs: 'column', sm: 'row' }}>
                <Autocomplete
                  freeSolo
                  fullWidth
                  options={predictions}
                  getOptionLabel={(option) => option.description || ''}
                  filterOptions={(x) => x}
                  loading={isFetching}
                  inputValue={address}
                  onInputChange={(event, value, reason) => {
                    setAddress(value);
                    setEnabled(!!value);
                  }}
                  onChange={(event, value) => {
                    if (value) {
                      setPlaceId(value.place_id);
                      setPlaceDescription(value.description);
                      setPlaceDetailsEnabled(true);
                      setGeoLocationEnable(true);
                      setZoneIdEnabled(true);
                    }
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      placeholder="Enter your delivery address"
                      variant="outlined"
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <InputAdornment position="start">
                            <LocationOnIcon sx={{ color: 'action.active', width: 20, height: 24 }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end" sx={{ ml: 0, mr: 0 }}>
                            <Button onClick={handleLiveLocation} sx={{ minWidth: 0, p: 0, ml: 0 }} disabled={isFetching} tabIndex={-1}>
                              <GpsFixedIcon color="primary" />
                            </Button>
                          </InputAdornment>
                        ),
                        sx: { borderRadius: 1.5, bgcolor: 'white' },
                      }}
                      sx={{
                        flexShrink: 0,
                        mb: { xs: 1, sm: 0 },
                        fontSize: { xs: 14, sm: 16 },
                      }}
                    />
                  )}
                />
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    bgcolor: 'white',
                    color: 'black',
                    fontWeight: 700,
                    px: { xs: 2, sm: 3, md: 4 },
                    py: 1.2,
                    borderRadius: 999,
                    whiteSpace: 'nowrap',
                    textAlign: 'center',
                    boxShadow: 'none',
                    border: '1px solid white',
                    minWidth: { xs: '80%', sm: 140 },
                    ml: { xs: 0, sm: 1 },
                    mt: { xs: 1, sm: 0 },
                    fontSize: { xs: 13, sm: 15 },
                    '&:hover': { bgcolor: 'grey.100', color: 'black' }
                  }}
                  disabled={isFetching}
                >
                  {isFetching ? 'Searching...' : 'SEARCH HERE'}
                </Button>
                <Typography sx={{ mx: { xs: 0, sm: 1 }, my: { xs: 1, sm: 0 }, fontSize: { xs: 13, sm: 15 } }}>or</Typography>
                <Button
                  type="button"
                  variant="contained"
                  sx={{
                    bgcolor: 'black',
                    color: 'white',
                    fontWeight: 700,
                    px: { xs: 2, sm: 3, md: 4 },
                    py: 1.2,
                    borderRadius: 999,
                    whiteSpace: 'nowrap',
                    textAlign: 'center',
                    boxShadow: 'none',
                    minWidth: { xs: '80%', sm: 140 },
                    ml: { xs: 0, sm: 1 },
                    mt: { xs: 1, sm: 0 },
                    fontSize: { xs: 13, sm: 15 },
                    '&:hover': { bgcolor: 'grey.900', color: 'white' }
                  }}
                  onClick={handlePickFromMap}
                >
                  PICK FROM MAP
                </Button>
              </Box>
            </Box>

            {/* Sign in link */}
            <Box mt={2} width="100%" textAlign={{ xs: 'center', md: 'left' }}>
              <Link href="#" underline="always" sx={{ color: 'black', fontSize: { xs: 15, sm: 17 }, lineHeight: '25px', fontWeight: 500, fontFamily: 'Poppins' }}>
                Or sign in
              </Link>
            </Box>

            {/* Burger Image (Left Column) */}
            <Box mt={{ xs: 2, md: 4 }} display={{ xs: 'none', md: 'block' }} width="100%">
              <Box component="img"
                src="/static/burgurs.png"
                alt="Burgers & Wings"
                sx={{ borderRadius: 2, width: '100%', maxWidth: { md: '80%', lg: '90%' }, ml: { md: 0, lg: '145px' }, zIndex: 5, position: 'relative', top: { md: -30, lg: -55 } }}
              />
            </Box>
          </Grid>
          {/* Right Image (Desktop only) */}
          <Grid item xs={12} lg={4} display={{ xs: 'none', lg: 'block' }} sx={{ position: 'relative', zIndex: 4, top: { lg: -80 }, left: { lg: 10 } }}>
            <Box component="img"
              src="/static/hungers.png"
              alt="Phone food promo"
              sx={{ width: '100%', borderRadius: 2, maxWidth: { lg: '100%' } }}
            />
          </Grid>
        </Grid>
      </Box>
      {/* Mobile Image at Bottom */}
      <Box display={{ xs: 'block', lg: 'none' }} mt={4} px={0}>
        <Box component="img"
          src="/static/mobile.png"
          alt="Mobile hand food"
          sx={{ width: '100%', borderRadius: 2, objectFit: 'cover', maxHeight: 320 }}
        />
      </Box>
      {openMap && (
        <MapModal
          open={openMap}
          handleClose={handleCloseMap}
          handleSelect={(latlng, addressStr) => handleMapLocationSelect(latlng, addressStr)}
        />
      )}
    </Box>
  )
}

export default CustomHome