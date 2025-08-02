"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, TrendingUp, Users, Award, Briefcase, Star } from "lucide-react"
import Image from "next/image"

export default function Placements() {
  const topRecruiters = [
    "DIVIS Laboratories Ltd",
    "Dr. Reddy's Laboratories",
    "Aurobindo Pharma",
    "Cipla Limited",
    "Sun Pharmaceutical",
    "Hetero Drugs",
    "Lupin Limited",
    "Glenmark Pharmaceuticals",
    "Torrent Pharmaceuticals",
    "Biocon Limited",
    "Cadila Healthcare",
    "Alkem Laboratories",
  ]

  const placementStats = [
    { icon: TrendingUp, value: "95%", label: "Placement Rate", color: "green" },
    { icon: Users, value: "500+", label: "Students Placed", color: "blue" },
    { icon: Building2, value: "50+", label: "Recruiting Companies", color: "purple" },
    { icon: Award, value: "₹8 LPA", label: "Highest Package", color: "yellow" },
  ]

  const jobRoles = [
    "Production Executive",
    "Quality Control Analyst",
    "Quality Assurance Officer",
    "Formulation Scientist",
    "Clinical Research Associate",
    "Regulatory Affairs Executive",
    "Medical Representative",
    "Pharmacovigilance Associate",
    "Research & Development Scientist",
    "Hospital Pharmacist",
  ]

  return (
    <section id="placements" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-yellow-500 text-black text-lg px-4 py-2">EAMCET CODE: SRPS</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Placements & Career</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Excellent placement record with top pharmaceutical companies
          </p>
        </div>

        {/* Placement Drive Image */}
        <div className="text-center mb-16">
          <div className="relative inline-block">
            <Image
              src="/images/placement-drive-divis.jpeg"
              alt="DIVIS Laboratories Placement Drive at SRIPS"
              width={800}
              height={500}
              className="rounded-lg shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Campus Placement Drive</h3>
              <p className="text-lg">DIVIS Laboratories Ltd - Pool Campus Drive</p>
              <Badge className="mt-2 bg-yellow-500 text-black">Industry Partnership Program</Badge>
            </div>
          </div>
        </div>

        {/* Placement Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {placementStats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-blue-600"
              >
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${stat.color}-100 flex items-center justify-center`}
                >
                  <IconComponent className={`h-8 w-8 text-${stat.color}-600`} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </Card>
            )
          })}
        </div>

        {/* Top Recruiters */}
        <Card className="mb-16">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-gray-900 flex items-center justify-center">
              <Building2 className="h-8 w-8 mr-3 text-blue-600" />
              Top Recruiting Companies
            </CardTitle>
            <p className="text-gray-600 mt-2">Leading pharmaceutical companies trust our graduates</p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {topRecruiters.map((company, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300"
                >
                  <Star className="h-5 w-5 text-yellow-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{company}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Job Roles */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                <Briefcase className="h-6 w-6 mr-3 text-blue-600" />
                Popular Job Roles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {jobRoles.map((role, index) => (
                  <div key={index} className="flex items-center p-3 bg-blue-50 rounded-lg">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700 font-medium">{role}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">Placement Support</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-lg text-blue-600 mb-3">Training & Development</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <Award className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Campus recruitment training programs
                  </li>
                  <li className="flex items-start">
                    <Users className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Personality development sessions
                  </li>
                  <li className="flex items-start">
                    <Briefcase className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Interview preparation workshops
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-lg text-blue-600 mb-3">Industry Connect</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <Building2 className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Strong institute-industry collaborations
                  </li>
                  <li className="flex items-start">
                    <TrendingUp className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Regular industrial visits and training
                  </li>
                  <li className="flex items-start">
                    <Star className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Alumni network support
                  </li>
                </ul>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Register for Placement - EAMCET Code: SRPS
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Success Story */}
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">100% Placement Success</h3>
            <p className="text-xl text-gray-700 mb-6 max-w-3xl mx-auto">
              "Our track record speaks for itself - consistent 100% placement rate with leading pharmaceutical
              companies. We prepare our students not just academically, but also professionally to excel in their
              careers."
            </p>
            <div className="flex justify-center items-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">100%</div>
                <div className="text-gray-600">Placement Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">₹4.5 LPA</div>
                <div className="text-gray-600">Average Package</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">50+</div>
                <div className="text-gray-600">Partner Companies</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
