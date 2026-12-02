import {
	COLOR_ROLES,
	COLOR_SCHEME,
	COLOR_SCHEME_INTERVAL_MS,
	ColorRole,
	toRgbVar,
} from '@/constants/colorScheme'
import {
	FC,
	ReactNode,
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react'

type ColorSchemeContextValue = {
	getColor: (role: ColorRole) => string
}

const ColorSchemeContext = createContext<ColorSchemeContextValue | null>(null)

export const ColorSchemeProvider: FC<{ children: ReactNode }> = ({
	children,
}) => {
	const [schemeIdx, setSchemeIdx] = useState(0)

	useEffect(() => {
		const intervalId = window.setInterval(
			() => setSchemeIdx(prev => (prev + 1) % COLOR_SCHEME.length),
			COLOR_SCHEME_INTERVAL_MS
		)

		return () => window.clearInterval(intervalId)
	}, [])

	const getColor = useCallback(
		(role: ColorRole) =>
			toRgbVar(COLOR_SCHEME[schemeIdx][COLOR_ROLES.indexOf(role)]),
		[schemeIdx]
	)

	const value = useMemo(() => ({ getColor }), [getColor])

	return (
		<ColorSchemeContext.Provider value={value}>
			{children}
		</ColorSchemeContext.Provider>
	)
}

export const useColorScheme = () => {
	const context = useContext(ColorSchemeContext)

	if (!context) {
		throw new Error(
			'useColorScheme must be used within a ColorSchemeProvider'
		)
	}

	return context
}
