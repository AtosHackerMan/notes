import { mergeQueryKeys } from "@lukemorales/query-key-factory"

import { commentsQueries } from "./comments"
import { postsQueries } from "./posts"
import { usersQueries } from "./users"

export const queries = mergeQueryKeys(postsQueries, commentsQueries, usersQueries)
