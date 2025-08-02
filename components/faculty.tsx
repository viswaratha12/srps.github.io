import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const facultyMembers = [
  {
    name: "Dr. Rajesh Kumar",
    designation: "Principal & Professor",
    qualification: "Ph.D in Pharmaceutical Chemistry",
    experience: "25+ Years",
    specialization: "Drug Design & Development",
    image: "/placeholder.svg?height=200&width=200&text=Dr.+Rajesh+Kumar",
  },
  {
    name: "Dr. Priya Sharma",
    designation: "Professor & HOD",
    qualification: "Ph.D in Pharmacology",
    experience: "20+ Years",
    specialization: "Clinical Pharmacology",
    image: "/placeholder.svg?height=200&width=200&text=Dr.+Priya+Sharma",
  },
  {
    name: "Dr. Anil Reddy",
    designation: "Associate Professor",
    qualification: "Ph.D in Pharmaceutics",
    experience: "15+ Years",
    specialization: "Drug Delivery Systems",
    image: "/placeholder.svg?height=200&width=200&text=Dr.+Anil+Reddy",
  },
  {
    name: "Dr. Sunitha Rao",
    designation: "Assistant Professor",
    qualification: "Ph.D in Pharmaceutical Analysis",
    experience: "12+ Years",
    specialization: "Quality Control & Assurance",
    image: "/placeholder.svg?height=200&width=200&text=Dr.+Sunitha+Rao",
  },
]

export default function Faculty() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Expert Faculty</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn from experienced pharmaceutical professionals and researchers who are leaders in their fields
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facultyMembers.map((faculty, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <Image
                  src={faculty.image || "/placeholder.svg"}
                  alt={faculty.name}
                  width={200}
                  height={200}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{faculty.name}</h3>
                <p className="text-blue-600 font-medium mb-2">{faculty.designation}</p>
                <Badge variant="secondary" className="mb-3">
                  {faculty.experience}
                </Badge>
                <p className="text-sm text-gray-600 mb-2">{faculty.qualification}</p>
                <p className="text-sm text-gray-500">{faculty.specialization}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
