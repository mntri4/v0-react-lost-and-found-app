import { ItemForm } from "@/components/item-form"

export default function ReportLostPage() {
  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Report a Lost Item</h1>
      <ItemForm type="lost" />
    </div>
  )
}
