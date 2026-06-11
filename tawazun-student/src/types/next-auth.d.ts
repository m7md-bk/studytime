import NextAuth, { DefaultSession } from 'next-auth'
import { JWT, DefaultJWT } from 'next-auth/jwt'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      xp: number
      level: number
      streak: number
    } & DefaultSession['user']
  }

  interface User {
    id: string
    xp: number
    level: number
    streak: number
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    xp: number
    level: number
    streak: number
  }
}
