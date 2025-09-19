import { MainLayout } from "@/components/layout/main-layout"
import { SettingsTabs } from "@/components/settings/settings-tabs"

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Pengaturan</h1>
          <p className="text-muted-foreground mt-1">Kelola preferensi dan pengaturan akun Anda</p>
        </div>
        <SettingsTabs />
      </div>
    </MainLayout>
  )
}
