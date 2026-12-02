import classNames, { type ArgumentArray } from 'classnames'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: ArgumentArray) => twMerge(classNames(inputs))
