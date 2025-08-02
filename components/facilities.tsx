"use client"

import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Microscope, Users, Wifi, Car, Home } from "lucide-react"
import Image from "next/image"

export default function Facilities() {
  const facilities = [
    {
      title: "Digital Library",
      description:
        "State-of-the-art library with extensive collection of pharmaceutical books, journals, and digital resources",
      icon: BookOpen,
      image: "/images/library-interior.jpeg",
      features: ["10,000+ Books", "Digital Resources", "Study Areas", "Research Support"],
    },
    {
      title: "Modern Laboratories",
      description: "Well-equipped laboratories for pharmaceutical analysis, formulation, and research activities",
      icon: Microscope,
      image: "/images/campus-building-main.jpeg",
      features: ["Research Labs", "Quality Control", "Formulation Lab", "Modern Equipment"],
    },
    {
      title: "Sports Complex",
      description: "Comprehensive sports facilities including grounds for various indoor and outdoor activities",
      icon: Users,
      image: "/images/sports-activity-ground.jpeg",
      features: ["Basketball Court", "Volleyball", "Traditional Games", "Fitness Center"],
    },
  ]

  const additionalFacilities = [
    { icon: Wifi, title: "Wi-Fi Campus", description: "High-speed internet connectivity throughout campus" },
    { icon: Car, title: "Transportation", description: "Bus facility for students from various locations" },
    { icon: Home, title: "Hostel Facility", description: "Comfortable accommodation for outstation students" },
    { icon: BookOpen, title: "Seminar Halls", description: "Modern halls for conferences and academic events" },
  ]

  return (
    <section id="facilities" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-yellow-500 text-black text-lg px-4 py-2">EAMCET CODE: SRPS</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Campus Facilities</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            World-class infrastructure supporting excellence in pharmaceutical education
          </p>
        </div>

        {/* Main Facilities */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {facilities.map((facility, index) => {
            const IconComponent = facility.icon
            return (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48">
                  <Image
                    src={facility.image || "/placeholder.svg"}
                    alt={facility.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center mb-2">
                      <IconComponent className="h-6 w-6 mr-2" />
                      <h3 className="text-xl font-bold">{facility.title}</h3>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed">{facility.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {facility.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Campus Images Gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <div className="relative group">
            <Image
              src="/images/campus-building-side.jpeg"
              alt="Campus Building Side View"
              width={300}
              height={200}
              className="rounded-lg shadow-lg w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Campus Infrastructure</span>
            </div>
          </div>
          <div className="relative group">
            <Image
              src="/images/student-sports-team.jpeg"
              alt="Student Sports Team"
              width={300}
              height={200}
              className="rounded-lg shadow-lg w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Sports Activities</span>
            </div>
          </div>
          <div className="relative group">
            <Image
              src="/images/sports-activity-kho-kho.jpeg"
              alt="Traditional Sports"
              width={300}
              height={200}
              className="rounded-lg shadow-lg w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Traditional Games</span>
            </div>
          </div>
          <div className="relative group">
            <Image
              src="/images/graduation-ceremony.jpeg"
              alt="Graduation Ceremony"
              width={300}
              height={200}
              className="rounded-lg shadow-lg w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Academic Events</span>
            </div>
          </div>
        </div>

        {/* Additional Facilities */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {additionalFacilities.map((facility, index) => {
            const IconComponent = facility.icon
            return (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300 bg-white">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                  <IconComponent className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-lg font-bold text-gray-900 mb-2">{facility.title}</CardTitle>
                <p className="text-gray-600 text-sm leading-relaxed">{facility.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Infrastructure Highlights */}
        <Card className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-3xl font-bold mb-6">Infrastructure Excellence</h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold text-yellow-400 mb-2">50+</div>
                <div className="text-blue-100">Acres Campus</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-yellow-400 mb-2">15+</div>
                <div className="text-blue-100">Laboratories</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-yellow-400 mb-2">500+</div>
                <div className="text-blue-100">Hostel Capacity</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-yellow-400 mb-2">24/7</div>
                <div className="text-blue-100">Campus Security</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
