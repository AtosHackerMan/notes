import { createQueryKeys } from "@lukemorales/query-key-factory"

import { api } from "@/api/client"

export const usersQueries = createQueryKeys("users", {
  list: {
    queryKey: null,
    queryFn: ({ signal }) => api.users.list({ signal }),
  },
})
