import type { Comment } from "@/types/comment"
import type { Post } from "@/types/post"
import type { User } from "@/types/user"

export const posts: Post[] = [
  { id: 1, userId: 1, title: "sunt aut facere", body: "quia et suscipit recusandae" },
  { id: 2, userId: 1, title: "qui est esse", body: "est rerum tempore vitae" },
  { id: 3, userId: 2, title: "Café con leche", body: "molestiae porro eius odio" },
]

export const comments: Comment[] = [
  { id: 1, postId: 1, name: "id labore ex", email: "Eliseo@gardner.biz", body: "laudantium enim" },
  { id: 2, postId: 1, name: "quo vero", email: "Jayne_Kuhic@sydney.com", body: "est natus enim" },
  { id: 3, postId: 2, name: "odio adipisci", email: "Nikita@garfield.biz", body: "quia molestiae" },
]

export const users: User[] = [
  { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" },
  { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv" },
]
