import { useSelector } from 'react-redux'
import { parseDateTolerant } from '@/utils/customFunctions'

const CustomFormatedTime = ({ date }) => {
    const { global } = useSelector((state) => state.globalSettings)
    let timeFormat = global?.timeformat
    if (timeFormat === '12') {
        return parseDateTolerant(date).format('hh:mm a')
    } else {
        return parseDateTolerant(date).format('HH:mm')
    }
}

export default CustomFormatedTime
