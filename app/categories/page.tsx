import { MainLayout } from "@/components/layout/main-layout"
import { CategoriesGrid } from "@/components/categories/categories-grid"

export default function CategoriesPage() {
  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Kategori Hukum</h1>
          <p className="text-muted-foreground mt-1">
            Jelajahi berbagai bidang hukum dan temukan advokat yang sesuai dengan kebutuhan Anda
          </p>
        </div>
        <CategoriesGrid />
      </div>
    </MainLayout>
  )
}
