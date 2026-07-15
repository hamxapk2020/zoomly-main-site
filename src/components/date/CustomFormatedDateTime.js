import { useSelector } from 'react-redux'
import { parseDateTolerant } from '@/utils/customFunctions'

const CustomFormatedDateTime = ({ date }) => {
    const { global } = useSelector((state) => state.globalSettings)
    let timeFormat = global?.timeformat



    if (timeFormat === '12') {
        return parseDateTolerant(date).format('ll hh:mm a')
    } else {
        return parseDateTolerant(date).format('ll HH:mm')
    }
}

export default CustomFormatedDateTime
