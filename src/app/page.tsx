import ThreeColumnLayout from '@/app/components/Layout/ThreeColumnLayout'
import LeftSidebar from '@/app/components/LeftSideBar'
import Feed from '@/app/components/Feed'
import RightSidebar from '@/app/components/RightSideBar'

export default function HomePage() {
  return (
    <ThreeColumnLayout
      left={<LeftSidebar />}
      center={<Feed />}
      right={<RightSidebar />}
    />
  )
}
