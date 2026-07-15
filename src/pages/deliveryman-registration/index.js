import CssBaseline from '@mui/material/CssBaseline'
import { useRouter } from 'next/router'
import React from 'react'
import CustomContainer from '../../components/container'
import { getServerSideProps } from '../index'
import { Box } from '@mui/material'

import DeliveryManComponent from '@/components/deliveryman-registration/DeliveryManComponent'
import Meta from '@/components/Meta'

const Index = ({ configData, landingPageData }) => {
    const router = useRouter()

    return (
        <>
            <CssBaseline />
            <Meta
                title={`Deliveryman Registration - ${configData?.business_name}`}
            />

            <Box
                sx={{
                    width: '100%',
                    backgroundImage: 'url(/static/banners/b2.jpg)', 
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    position: 'relative',
                    pb: 5,
                    pt: 1,
                }}
            >
                {/* Optional: Add centered text here if needed */}

            <CustomContainer>
                <DeliveryManComponent
                    configData={configData}
                    landingPageData={landingPageData}
                />
            </CustomContainer>
            
            </Box>
        </>
    )
}

export default Index

export { getServerSideProps }
