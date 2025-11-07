import { Outlet } from "react-router"
import Navbar from "./Navbar"
import Footer from "./Footer"
import WaitlistBanner from "./asideComponents/WaitlistBanner"

const AppLayout = () => {
  return (
   <>
    <div>
        <aside>
            <WaitlistBanner />
        </aside>
        <div>
            <Navbar />
        </div>

        <main>
            <Outlet />
        </main>

        <div>
            <Footer />
        </div>
    </div>
   </>
  )
}

export default AppLayout
