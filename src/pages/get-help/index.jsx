import React, { useState } from 'react';
import { Stack } from '@mui/system'
import Meta from '@/components/Meta';
import { checkMaintenanceMode } from '@/utils/customFunctions';
import { Typography, Box } from '@mui/material';
import HelpWithOrder from '@/components/get-help/OrderHelp';
import SafetyConcerns from '../../components/get-help/SafetyConcern';
import Payments from '@/components/get-help/Payments';
import HelpSupport from '@/components/get-help/Support';
import DeliveryPickup from '@/components/get-help/DeliveryPickup';
import NavigationIssues from '@/components/get-help/NavigationIssues';
import GetHelpBanner from '@/components/get-help/Banner';

const GetHelp = ({ configData}) => {
    const [searchTerm, setSearchTerm] = useState('');
    return (
        <Box sx={{ minHeight: '100vh', mt: {xs:8, md: 13}, backgroundColor: '#fff', }}>
        <Meta title={`Get Help `} />
            <GetHelpBanner setSearchTerm={setSearchTerm} />
            <HelpWithOrder searchTerm={searchTerm} />
            <SafetyConcerns searchTerm={searchTerm} />
            <Payments searchTerm={searchTerm}/>
            <DeliveryPickup searchTerm={searchTerm} />
            <NavigationIssues searchTerm={searchTerm} />
            <HelpSupport />
        </Box>
    )
}

export default GetHelp;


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