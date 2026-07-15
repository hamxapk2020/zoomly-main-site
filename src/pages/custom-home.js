import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import CustomHome from '../components/custom-home/CustomHome'
import { setGlobalSettings } from '@/redux/slices/global'
import { setLandingPageData } from '@/redux/slices/storedData'
import { CustomHeader } from '@/api/Headers'
import { checkMaintenanceMode } from '@/utils/customFunctions'

const CustomHomePage = ({ configData, landingPageData }) => {
  const dispatch = useDispatch()
  useEffect(() => {
    if (configData) dispatch(setGlobalSettings(configData))
    if (landingPageData) dispatch(setLandingPageData(landingPageData))
  }, [configData, landingPageData])

  return <CustomHome configData={configData} landingPageData={landingPageData} />
}

export default CustomHomePage

export { getServerSideProps } from './index'