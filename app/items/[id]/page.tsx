import { notFound } from "next/navigation"
import Image from "next/image"
import { format } from "date-fns"
import { MapPin, Calendar, Phone, Mail, ArrowLeft } from 'lucide-react'
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getItemById } from "@/lib/data"
import { ClaimItemButton } from "@/components/claim-item-button"

interface ItemPageProps {
  params: {
    id: string
  }
}

export default async function ItemPage({ params }: ItemPageProps) {
  const item = await getItemById(params.id)
  
  if (!item) {
    notFound()
  }
  
  return (
    <div className="container mx-auto px-4 py-6">
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/" className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to listings
        </Link>
      </Button>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative aspect-square md:aspect-auto md:h-full rounded-lg overflow-hidden border">
          <Image
            src={item.imageUrl || "/placeholder.svg?height=600&width=600&query=lost+item"}
            alt={item.title}
            fill
            className="object-cover"
          />
        </div>
        
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={item.type === "lost" ? "destructive" : "default"}>
              {item.type === "lost" ? "Lost" : "Found"}
            </Badge>
            <span className="text-sm text-muted-foreground">
              Posted {format(new Date(item.createdAt), "PPP")}
            </span>
          </div>
          
          <h1 className="text-3xl font-bold">{item.title}</h1>
          <p className="text-muted-foreground mt-1">{item.category}</p>
          
          <Separator className="my-6" />
          
          <div className="space-y-4">
            <div>
              <h2 className="font-semibold text-lg">Description</h2>
              <p className="mt-2">{item.description}</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Location</p>
                    <p className="text-sm text-muted-foreground">{item.location}</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Date {item.type === "lost" ? "Lost" : "Found"}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(item.date), "PPP")}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Separator />
            
            <div>
              <h2 className="font-semibold text-lg">Contact Information</h2>
              <Card className="mt-2">
                <CardContent className="p-4 flex items-center gap-3">
                  {item.contactInfo.includes("@") ? (
                    <Mail className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Phone className="h-5 w-5 text-muted-foreground" />
                  )}
                  <p>{item.contactInfo}</p>
                </CardContent>
              </Card>
            </div>
            
            <div className="pt-4">
              <ClaimItemButton item={item} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
