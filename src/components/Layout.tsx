import { Outlet } from 'react-router'
import Header from './Header'

export default function Layout() {
  return (
    <>
      <Header />
      <main className="pt-14 sm:pt-16 flex-1">
        <Outlet />
      </main>
    </>
  )
}
