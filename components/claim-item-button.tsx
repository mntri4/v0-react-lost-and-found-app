"use client"

import { useState } from "react"
import { Item } from "@/lib/types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { claimItem } from "@/lib/actions"

interface ClaimItemButtonProps {
  item: Item
}

export function ClaimItemButton({ item }: ClaimItemButtonProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [contactInfo, setContactInfo] = useState("")
  const [claimDetails, setClaimDetails] = useState("")
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      await claimItem({
        itemId: item.id,
        contactInfo,
        claimDetails
      })
      
      setOpen(false)
      // In a real app, you would show a success notification
    } catch (error) {
      console.error("Error submitting claim:", error)
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
          {item.type === "lost" ? "I Found This Item" : "This Is My Item"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {item.type === "lost" ? "Report Found Item" : "Claim This Item"}
          </DialogTitle>
          <DialogDescription>
            {item.type === "lost" 
              ? "Provide details to help verify you've found this item." 
              : "Provide details to help verify this is your item."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="contact">Your Contact Information</Label>
              <Input 
                id="contact" 
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="Email or phone number"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="details">
                {item.type === "lost" 
                  ? "Where and when did you find it?" 
                  : "Provide proof of ownership"}
              </Label>
              <Textarea 
                id="details" 
                value={claimDetails}
                onChange={(e) => setClaimDetails(e.target.value)}
                placeholder={item.type === "lost" 
                  ? "Please provide details about where and when you found this item..." 
                  : "Please provide details that only the owner would know..."}
                className="min-h-[120px]"
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
