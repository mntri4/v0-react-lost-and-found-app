import Link from "next/link"
import { ItemCard } from "@/components/item-card"
import { SearchFilters } from "@/components/search-filters"
import { MapView } from "@/components/map-view"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getRecentItems } from "@/lib/data"

export default async function Home() {
  const recentItems = await getRecentItems()
  
  return (
    <main className="container mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Regional Lost & Found</h1>
          <p className="text-muted-foreground mt-2">Find lost items or report what you've found in your area</p>
        </div>
        <div className="flex gap-4">
          <Button asChild>
            <Link href="/items/report-lost">Report Lost Item</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/items/report-found">Report Found Item</Link>
          </Button>
        </div>
      </div>
      
      <SearchFilters />
      
      <Tabs defaultValue="list" className="mt-8">
        <TabsList className="grid w-full md:w-[400px] grid-cols-2">
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
        </TabsList>
        <TabsContent value="list" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="map" className="mt-4">
          <MapView items={recentItems} />
        </TabsContent>
      </Tabs>
    </main>
  )
}
