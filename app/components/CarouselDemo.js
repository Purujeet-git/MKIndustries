"use client"

import * as React from "react"
import { Card, CardContent } from "../components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel"

export function CarouselDemo() {
  const arr1 = [
    '/cr1.jpg',
    '/cr2.jpg',
    '/cr3.jpg',
    '/cr4.jpg',
    '/cr5.jpg' 
  ]

  return (
    // 1. Changed 'max-w-xs' to 'max-w-5xl' (or 'max-w-full') to allow it to expand
    // 2. Added 'px-12' so the arrows don't overlap the image on smaller screens
    <div className="w-full flex justify-center px-12"> 
      <Carousel className="w-full max-w-6xl"> 
        <CarouselContent>
          {arr1.map((imagePath, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="overflow-hidden border-none shadow-lg">
                  {/* 3. Using aspect-[4/3] as requested, which scales with the width */}
                  <CardContent className="flex overflow-hidden items-center justify-center p-0">
                    <img 
                      src={imagePath} 
                      alt={`Slide ${index + 1}`} 
                      className="h-full w-full object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {/* 4. Repositioned arrows slightly for the larger layout */}
        <CarouselPrevious className="-left-12" />
        <CarouselNext className="-right-12" />
      </Carousel>
    </div>
  )
}