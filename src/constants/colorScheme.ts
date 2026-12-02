export const COLOR_ROLES = ['one', 'two', 'three', 'four'] as const

export type ColorRole = (typeof COLOR_ROLES)[number]

const SCHEME_COUNT = 4

export const COLOR_SCHEME = Array.from({ length: SCHEME_COUNT }, (_, idx) =>
	COLOR_ROLES.map(role => `global-color-${role}-scheme-${idx + 1}`)
)

export const COLOR_SCHEME_INTERVAL_MS = 12000

export const toRgbVar = (token: string) => `rgb(var(--${token}))`
