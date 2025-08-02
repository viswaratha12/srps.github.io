"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GraduationCap, Clock, Users, BookOpen, Award, Microscope } from "lucide-react"
import Image from "next/image"

export default function Programs() {
  const programs = [
    {
      title: "B.Pharm (Bachelor of Pharmacy)",
      duration: "4 Years (8 Semesters)",
      seats: "120 Seats",
      description:
        "Comprehensive undergraduate program preparing competent pharmacists with theoretical knowledge and practical skills.",
      highlights: [
        "12+ years of educating experience",
        "Industry-oriented curriculum",
        "Regular practice school projects",
        "Strong institute-industry collaborations",
      ],
      icon: GraduationCap,
      color: "blue",
    },
    {
      title: "M.Pharm - Pharmaceutics",
      duration: "2 Years",
      seats: "30 Seats",
      description: "Specialization in design and development of dosage forms and drug delivery methodologies.",
      highlights: [
        "8+ years of educating experience",
        "Novel drug delivery systems",
        "Formulation R&D focus",
        "Industry collaboration",
      ],
      icon: Microscope,
      color: "green",
    },
    {
      title: "M.Pharm - Pharmaceutical Analysis",
      duration: "2 Years",
      seats: "30 Seats",
      description: "Focus on chemical composition, structure and behavior analysis of pharmaceutical compounds.",
      highlights: [
        "Sophisticated research lab facilities",
        "Quality assurance training",
        "100% placement record",
        "High impact publications",
      ],
      icon: Award,
      color: "purple",
    },
  ]

  const careerOpportunities = [
    "Pharmaceutical Industry (Production, QC, QA, R&D)",
    "Clinical Research Organizations",
    "Hospital Pharmacist",
    "Marketing & Sales",
    "Retail/Wholesale Pharmacy Business",
    "Academic Career",
    "Drug Regulatory Affairs",
  ]

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-yellow-500 text-black text-lg px-4 py-2">EAMCET CODE: SRPS</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Academic Programs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive pharmaceutical education programs designed to meet industry demands
          </p>
        </div>

        {/* Campus Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="relative">
            <Image
              src="/images/campus-building-main.jpeg"
              alt="SRIPS Main Campus"
              width={400}
              height={250}
              className="rounded-lg shadow-lg w-full h-48 object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
              Main Campus Building
            </div>
          </div>
          <div className="relative">
            <Image
              src="/images/library-interior.jpeg"
              alt="SRIPS Library"
              width={400}
              height={250}
              className="rounded-lg shadow-lg w-full h-48 object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
              Digital Library
            </div>
          </div>
          <div className="relative">
            <Image
              src="/images/placement-drive-divis.jpeg"
              alt="Placement Drive"
              width={400}
              height={250}
              className="rounded-lg shadow-lg w-full h-48 object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
              Industry Placement Drive
            </div>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => {
            const IconComponent = program.icon
            return (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300 border-t-4 border-t-blue-600">
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${program.color}-100 flex items-center justify-center`}
                  >
                    <IconComponent className={`h-8 w-8 text-${program.color}-600`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mb-2">{program.title}</CardTitle>
                  <div className="flex justify-center gap-2 mb-4">
                    <Badge variant="outline" className="text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      {program.duration}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <Users className="h-3 w-3 mr-1" />
                      {program.seats}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{program.description}</p>
                  <div className="space-y-2 mb-6">
                    {program.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start text-sm">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Apply Now - EAMCET Code: SRPS</Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Why B.Pharm at SRIPS */}
        <Card className="mb-16 bg-gradient-to-r from-blue-50 to-yellow-50 border-2 border-yellow-400">
          <CardContent className="p-8">
            <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">
              Why B.Pharm at Sankar Reddy Institute of Pharmaceutical Sciences?
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-semibold mb-4 text-blue-600">Quality Education & Industry Focus</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <BookOpen className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Most preferred B.Pharm college in Andhra Pradesh
                  </li>
                  <li className="flex items-start">
                    <Award className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    More than 12 years of educating experience
                  </li>
                  <li className="flex items-start">
                    <Users className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Highly qualified and experienced faculty
                  </li>
                  <li className="flex items-start">
                    <Microscope className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Regular practice school projects for research aptitude
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-4 text-blue-600">Industry Collaboration & Development</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <Award className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Real-time industrial training and visits
                  </li>
                  <li className="flex items-start">
                    <Users className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Strong institute-industry collaborations
                  </li>
                  <li className="flex items-start">
                    <GraduationCap className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Campus recruitment training
                  </li>
                  <li className="flex items-start">
                    <BookOpen className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    Overall personality development programs
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Career Opportunities */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-gray-900">Career Opportunities</CardTitle>
            <p className="text-gray-600 mt-2">Diverse career paths in pharmaceutical industry</p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {careerOpportunities.map((career, index) => (
                <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 font-medium">{career}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
