import { prisma } from "db/client";

export default async function Home() {

  const users = await prisma.user.findMany();
  return (
    <div>
      <h1>Hello World</h1>
    <div className="flex flex-col gap-4">
    {users.map((user) => (
        <div key={user.id} className="text-2xl font-bold">{user.username}</div>
      ))}
    </div>
    </div>
  )
}