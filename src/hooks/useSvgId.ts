import { useId } from 'react'

const useSvgId = (prefix: string) => `${prefix}-${useId().replace(/:/g, '')}`

export default useSvgId
