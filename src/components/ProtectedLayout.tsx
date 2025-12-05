import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { getSitePassword, hasAccess } from '../auth'

export default function ProtectedLayout() {
  const location = useLocation()
  const sitePassword = getSitePassword()

  // If no password configured, do not lock the site
  if (!sitePassword) {
    return <Outlet />
  }

  if (hasAccess()) {
    return <Outlet />
  }

  return (
    <Navigate
      to="/unlock"
      replace
      state={{ from: { pathname: location.pathname, search: location.search, hash: location.hash } }}
    />
  )
}



