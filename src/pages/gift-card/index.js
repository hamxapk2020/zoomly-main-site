import React from 'react';
import { Box } from '@mui/material';
import Link from 'next/link';
import Meta from '@/components/Meta';
import { checkMaintenanceMode } from '@/utils/customFunctions';
import GiftBanner from '@/components/gift-card/gift-banner';
import GiftCardZoomly from '@/components/gift-card/gift-card-zoomly';
import GiftCardSupport from '@/components/gift-card/gift-card-support';
import GiftCardFAQ from '@/components/gift-card/gift-card-faq';
import HowToBuy from '@/components/gift-card/how-to-buy';
import ReceiveZoomlyWrapper from '@/components/gift-card/receive-zoomly-wrapper';
import Redeem from '@/components/gift-card/gift-card-redeem';

const GiftCard = ({ configData}) => {
  return (
    <Box sx={{ backgroundColor: '#F6F4EF', minHeight: '100vh' }}>
      <Meta title={`Gift Cards - ${configData?.business_name}`} />
      <GiftBanner />
      <GiftCardZoomly />
      <HowToBuy />
      <ReceiveZoomlyWrapper />
      <Redeem />
      <GiftCardFAQ />
      <GiftCardSupport />
    </Box>
  );
};

export default GiftCard;


export const getServerSideProps = async (context) => {
    const { req } = context
    const language = req.cookies?.languageSetting || 'en'

    let configData = null

    try {
        const configRes = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/config`,
            {
                method: 'GET',
                headers: {
                    'X-software-id': 33571750,
                    'X-server': 'server',
                    'X-localization': language,
                    origin: process.env.NEXT_CLIENT_HOST_URL,
                },
            }
        )

        if (!configRes.ok) throw new Error(`Config fetch failed: ${configRes.status}`)

        configData = await configRes.json()
    } catch (error) {
        console.error('Config fetch error:', error)
    }

    
    // Redirect to 404 if data is missing
    if (
        !configData ||
        (Array.isArray(configData) && configData.length === 0)
    ) {
        return {
            redirect: {
                destination: '/404',
                permanent: false,
            },
        }
    }

    // Redirect to maintenance page if needed
    if (checkMaintenanceMode(configData)) {
        return {
            redirect: {
                destination: '/maintenance',
                permanent: false,
            },
        }
    }

    return {
        props: {
            configData,
        },
    }
}