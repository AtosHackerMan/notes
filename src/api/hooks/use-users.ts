import { useQuery } from "@tanstack/react-query"

import { queries } from "@/api/queries"
import type { User, UserId } from "@/types/user"

export type UsersById = Record<UserId, User>

const selectUsersById = (users: User[]): UsersById =>
  Object.fromEntries(users.map((user) => [user.id, user]))

export function useUsersById() {
  return useQuery({ ...queries.users.list, select: selectUsersById })
}
