/** Row of buttons that stacks and goes full-width on small screens. */
export default function ButtonRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center [&>a]:w-full sm:[&>a]:w-auto">
      {children}
    </div>
  )
}
