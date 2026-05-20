const rawBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "/komplcld1"

export const SITE_BASE_PATH =
  rawBasePath === "/" ? "" : rawBasePath.replace(/\/+$/, "")

export const SITE_URL = `https://kotelgavno.ru${SITE_BASE_PATH || ""}/`

export function sitePath(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`

  return `${SITE_BASE_PATH}${normalizedPath}`
}
