"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Users, Award, BookOpen } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/campus-building-main.jpeg"
          alt="SRIPS Campus Building"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-blue-900/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        {/* EAMCET Code Badge */}
        <Badge className="mb-6 bg-yellow-500 text-black text-lg px-6 py-2 font-bold hover:bg-yellow-400">
          🎯 EAMCET CODE: SRPS
        </Badge>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Sankar Reddy Institute of
          <span className="text-yellow-400 block">Pharmaceutical Sciences</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
          Preparing The Servant Leaders Of Tomorrow through Value-Based Pharmacy Education
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3">
            Apply Now - Use Code: SRPS
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 bg-transparent"
          >
            Virtual Campus Tour
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 text-center">
              <GraduationCap className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
              <div className="text-2xl font-bold">12+</div>
              <div className="text-sm">Years Experience</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-sm">Alumni</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 text-center">
              <Award className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
              <div className="text-2xl font-bold">95%</div>
              <div className="text-sm">Placement Rate</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 text-center">
              <BookOpen className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
              <div className="text-2xl font-bold">JNTU</div>
              <div className="text-sm">Affiliated</div>
            </CardContent>
          </Card>
        </div>

        {/* Floating EAMCET Info Card */}
        <Card className="absolute bottom-8 right-8 bg-yellow-500 text-black max-w-xs hidden lg:block">
          <CardContent className="p-4">
            <h3 className="font-bold text-lg mb-2">EAMCET 2024</h3>
            <p className="text-sm mb-2">
              Use Code: <span className="font-bold">SRPS</span>
            </p>
            <p className="text-xs">During counselling for seat allotment</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
