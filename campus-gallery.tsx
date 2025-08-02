"use client"

import Image from "next/image"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const galleryItems = [
  {
    id: 1,
    title: "Main Campus Building",
    category: "Facilities",
    image: "/images/campus-building-main.jpeg",
    description: "Modern multi-story academic building with colorful architecture and green campus surroundings",
  },
  {
    id: 2,
    title: "Digital Library",
    category: "Facilities",
    image: "/images/library-interior.jpeg",
    description: "Well-equipped library with study tables, extensive book collection and modern amenities",
  },
  {
    id: 3,
    title: "Graduation Ceremony 2021",
    category: "Events",
    image: "/images/graduation-ceremony.jpeg",
    description: "Annual convocation ceremony with faculty in academic robes celebrating student achievements",
  },
  {
    id: 4,
    title: "Student Sports Team",
    category: "Student Life",
    image: "/images/student-sports-team.jpeg",
    description: "Students in college uniforms participating in inter-collegiate sports competitions",
  },
  {
    id: 5,
    title: "Sports Ground Activities",
    category: "Activities",
    image: "/images/sports-activity-ground.jpeg",
    description: "Students engaging in traditional sports activities on the college playground",
  },
  {
    id: 6,
    title: "Campus Placement Drive",
    category: "Activities",
    image: "/images/placement-drive-divis.jpeg",
    description: "DIVIS Laboratories campus recruitment drive with students and company representatives",
  },
  {
    id: 7,
    title: "Campus Infrastructure",
    category: "Facilities",
    image: "/images/campus-building-side.jpeg",
    description: "Side view of the main academic building showing the institutional architecture",
  },
  {
    id: 8,
    title: "Traditional Sports - Kho Kho",
    category: "Activities",
    image: "/images/sports-activity-kho-kho.jpeg",
    description: "Students participating in traditional Indian sport Kho Kho on the college grounds",
  },
]

const categories = ["All", "Facilities", "Student Life", "Activities", "Events"]

export default function CampusGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  const filteredItems =
    selectedCategory === "All" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-yellow-500 text-black text-lg px-4 py-2 font-bold">EAMCET CODE: SRPS</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">SRIPS Campus Gallery</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover life at Sankar Reddy Institute of Pharmaceutical Sciences through these authentic snapshots of our
            campus facilities, student activities, and memorable moments.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className={`group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
                index % 7 === 0 || index % 7 === 4 ? "md:col-span-2 md:row-span-1" : ""
              }`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <CardContent className="p-0 relative">
                <div className="relative overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category Badge */}
                  <Badge variant="secondary" className="absolute top-3 left-3 bg-white/90 text-gray-800">
                    {item.category}
                  </Badge>

                  {/* Overlay Content */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-end p-6 text-white transition-all duration-300 ${
                      hoveredItem === item.id ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                    }`}
                  >
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-200">{item.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-indigo-600 mb-2">12+</div>
            <div className="text-gray-600">Years of Excellence</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600 mb-2">1000+</div>
            <div className="text-gray-600">Alumni Network</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600 mb-2">95%</div>
            <div className="text-gray-600">Placement Rate</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600 mb-2">50+</div>
            <div className="text-gray-600">Industry Partners</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Join SRIPS Family?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Experience pharmaceutical education excellence firsthand. Schedule a campus visit or learn more about our
            programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
              Schedule Campus Visit
            </Button>
            <Button size="lg" variant="outline">
              View Academic Programs
            </Button>
          </div>
          <div className="mt-4">
            <Badge className="bg-yellow-500 text-black text-lg px-4 py-2 font-bold">Remember: EAMCET CODE - SRPS</Badge>
          </div>
        </div>
      </div>
    </div>
  )
}
