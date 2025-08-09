"use client"

import { formatDistanceToNow } from "date-fns"
import { MapPin } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Item } from "@/lib/types"

interface ItemCardProps {
  item: Item
}

export function ItemCard({ item }: ItemCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-video relative">
        <Image
          src={item.imageUrl || "/placeholder.svg?height=200&width=400&query=lost+item"}
          alt={item.title}
          fill
          className="object-cover"
        />
        <Badge 
          className="absolute top-2 right-2" 
          variant={item.type === "lost" ? "destructive" : "default"}
        >
          {item.type === "lost" ? "Lost" : "Found"}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="line-clamp-1">{item.title}</CardTitle>
        <CardDescription className="flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {item.location}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm line-clamp-2">{item.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
        </div>
        <Button asChild size="sm">
          <Link href={`/items/${item.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
