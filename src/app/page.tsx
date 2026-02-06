import ThreeColumnLayout from '@/app/components/Layout/ThreeColumnLayout'
import LeftSidebar from '@/app/components/LeftSideBar'
import Feed from '@/app/components/Feed'
import RightSidebar from '@/app/components/RightSideBar'
import AppHeader from '@/app/components/Header/AppHeader'

export default function HomePage() {
  return (
    <>
      <AppHeader />
      <ThreeColumnLayout
        left={<LeftSidebar />}
        center={<Feed />}
        right={<RightSidebar />}
      />
    </>
  )
}
