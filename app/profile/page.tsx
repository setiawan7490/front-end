import { MainLayout } from "@/components/layout/main-layout"
import { ProfileHeader } from "@/components/profile/profile-header"
import { ProfileTabs } from "@/components/profile/profile-tabs"

export default function ProfilePage() {
  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        <ProfileHeader />
        <ProfileTabs />
      </div>
    </MainLayout>
  )
}
