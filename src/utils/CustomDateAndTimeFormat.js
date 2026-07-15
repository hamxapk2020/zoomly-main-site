import { parseDateTolerant } from '@/utils/customFunctions'

export const CustomDateFormat = (date) => {
    return parseDateTolerant(date).format('ll')
}
