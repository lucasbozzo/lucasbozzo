import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-medium">Lucas Bozzo</h1>
      <p className="mt-4">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
    </div>
  )
}
