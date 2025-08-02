"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Award, BookOpen, Heart } from "lucide-react"
import Image from "next/image"

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-yellow-500 text-black">EAMCET CODE: SRPS</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About Our Institute</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Under the aegis of Nagarjuna Educational Society, established in 1991
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Chairman's Message */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Chairman's Message</h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                "Nagarjuna Educational Society is functioning excellently in educational field. I started Nagarjuna
                Educational Society in 1991 with the mission of providing highest quality education to downtrodden,
                needy and poor students."
              </p>
              <p>
                "I started Sankar Reddy Institute of Pharmaceutical Sciences, keeping in views the future demands of
                society and industry to face the challenges of science and technology revolution."
              </p>
              <p>
                "I am delighted to know that this institute has established its reputation as one of the best Pharmacy
                colleges under JNTU Kakinada."
              </p>
            </div>
          </div>

          {/* Graduation Image */}
          <div className="relative">
            <Image
              src="/images/graduation-ceremony.jpeg"
              alt="SRIPS Graduation Ceremony"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="font-bold text-lg">Graduation Ceremony 2021</h4>
              <p className="text-sm">Celebrating Academic Excellence</p>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="border-l-4 border-l-blue-600">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <Heart className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <strong>Pharmacy Education: Preparing The Servant Leaders Of Tomorrow</strong>
                <br />
                <br />
                Sankar Reddy Institute of Pharmaceutical Sciences exists to advance human health and quality of life by
                imparting value based updated pharmacy education and spiritualism so as to develop professionally
                competent and socially obliged pharmacists with highest nobility & self respect.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardContent className="p-8">
              <div className="flex items-center mb-4">
                <Award className="h-8 w-8 text-yellow-500 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Giving highest priority on personal, professional, social and spiritual development of the student,
                which will nurture highest nobility & self respect in them. Creating educational experiences in
                Pharmacy, which will support our students and prepare them to face ever coming challenges in research
                and practice environment.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Library Image */}
        <div className="text-center mb-12">
          <Image
            src="/images/library-interior.jpeg"
            alt="SRIPS Digital Library"
            width={800}
            height={500}
            className="rounded-lg shadow-xl mx-auto"
          />
          <p className="text-gray-600 mt-4 text-lg">State-of-the-art Digital Library & Reading Room</p>
        </div>

        {/* Key Highlights */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h4 className="font-bold text-lg mb-2">12+ Years</h4>
            <p className="text-gray-600">Educational Excellence</p>
          </Card>
          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h4 className="font-bold text-lg mb-2">JNTU Kakinada</h4>
            <p className="text-gray-600">Affiliated University</p>
          </Card>
          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h4 className="font-bold text-lg mb-2">₹50+ Lakhs</h4>
            <p className="text-gray-600">Research Grants</p>
          </Card>
          <Card className="text-center p-6 hover:shadow-lg transition-shadow">
            <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h4 className="font-bold text-lg mb-2">80+ Publications</h4>
            <p className="text-gray-600">Research Papers</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
