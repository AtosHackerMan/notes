const readRequired = (name: string, value: string | undefined): string => {
  if (!value) {
    throw new Error(`Missing env variable ${name}. Copy .env.example to .env.`)
  }
  return value
}

export const API_URL = readRequired("EXPO_PUBLIC_API_URL", process.env.EXPO_PUBLIC_API_URL)
