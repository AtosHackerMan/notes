import type { api } from "@/api/client"

type Api = typeof api

export const mockApi = {
  posts: { list: jest.fn(), getById: jest.fn() },
  comments: { list: jest.fn(), listByPost: jest.fn(), create: jest.fn() },
  users: { list: jest.fn() },
} satisfies { [R in keyof Api]: { [M in keyof Api[R]]: jest.Mock } }

export const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn() }
