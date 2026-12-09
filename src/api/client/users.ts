import type { AxiosInstance } from "axios"

import { ENDPOINTS } from "@/constants/api"
import type { RequestOptions } from "@/types/api"
import type { User } from "@/types/user"

export class UsersAPI {
  constructor(private readonly http: AxiosInstance) {}

  list = async ({ signal }: RequestOptions = {}): Promise<User[]> => {
    const { data } = await this.http.get<User[]>(ENDPOINTS.users, { signal })
    return data
  }
}
