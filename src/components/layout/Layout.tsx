import { Outlet } from 'react-router-dom'
import { Banner } from './Banner'
import { ProfileSidebar } from './ProfileSidebar'
import { NavSidebar } from './NavSidebar'
import { Footer } from './Footer'
import styles from './Layout.module.css'

export function Layout() {
  return (
    <div className={styles.page}>
      <Banner />
      <div className={styles.columns}>
        <ProfileSidebar />
        <main className={styles.main}>
          <Outlet />
        </main>
        <NavSidebar />
      </div>
      <Footer />
    </div>
  )
}
