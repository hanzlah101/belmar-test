export type User = {
  id: string
  name: string
  email: string | null
  phone: string | null
  profilePic: string | null
  age: number
  gender: "male" | "female" | "other"
  role: "PATIENT" | "ADMIN"
  isVerified: boolean | null
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  user: User | null
  token: string | null
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  setAuth: (user: User, token: string) => void
  fetchAndSetUser: (token: string) => Promise<User | null>
  logout: () => void
}
