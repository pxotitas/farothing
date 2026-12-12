import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Banner } from './Banner'
import { ProfileSidebar } from './ProfileSidebar'
import { NavSidebar } from './NavSidebar'
import { Footer } from './Footer'
import { SlotsContext } from './slots'
import styles from './Layout.module.css'

export function Layout() {
  const [left, setLeft] = useState<HTMLElement | null>(null)
  const [right, setRight] = useState<HTMLElement | null>(null)

  return (
    <SlotsContext.Provider value={{ left, right }}>
      <div className={styles.page}>
        <Banner />
        <div className={styles.columns}>
          <ProfileSidebar slotRef={setLeft} />
          <main className={styles.main}>
            <Outlet />
          </main>
          <NavSidebar slotRef={setRight} />
        </div>
        <Footer />
      </div>
    </SlotsContext.Provider>
  )
}
