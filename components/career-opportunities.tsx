import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Building, GraduationCap, Users } from "lucide-react"

const careerPaths = [
  {
    icon: Building,
    title: "Pharmaceutical Industry",
    description: "Work in Production, Formulation, Quality Control and Assurance, R&D departments",
    opportunities: [
      "Production Manager",
      "Formulation Scientist",
      "Quality Control Executive",
      "R&D Scientist",
      "Pre-Formulation Scientist",
    ],
  },
  {
    icon: Briefcase,
    title: "Marketing & Sales",
    description: "B.Pharm graduates with communication skills find excellent opportunities in pharmaceutical marketing",
    opportunities: [
      "Medical Representative",
      "Product Manager",
      "Sales Manager",
      "Marketing Executive",
      "Business Development",
    ],
  },
  {
    icon: Users,
    title: "Healthcare Sector",
    description: "Significant role in healthcare system with opportunities in hospitals and clinical research",
    opportunities: [
      "Hospital Pharmacist",
      "Clinical Research Assistant",
      "Pharmacovigilance Officer",
      "Drug Regulatory Affairs",
      "Drugs Control Administration",
    ],
  },
  {
    icon: GraduationCap,
    title: "Entrepreneurship & Academia",
    description: "Start your own pharmacy business or pursue teaching and research careers",
    opportunities: [
      "Retail Pharmacy Owner",
      "Wholesale Pharmacy Business",
      "Academic Professor",
      "Research Scientist",
      "Pharmaceutical Consultant",
    ],
  },
]

export default function CareerOpportunities() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Professional Career Opportunities</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Diverse career paths available for pharmacy graduates across various sectors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {careerPaths.map((career, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <career.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{career.title}</CardTitle>
                </div>
                <p className="text-gray-600">{career.description}</p>
              </CardHeader>
              <CardContent>
                <h4 className="font-semibold text-gray-900 mb-3">Career Opportunities:</h4>
                <ul className="space-y-2">
                  {career.opportunities.map((opportunity, oppIndex) => (
                    <li key={oppIndex} className="text-sm text-gray-600 flex items-center">
                      <div className="w-1 h-1 bg-blue-600 rounded-full mr-3"></div>
                      {opportunity}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
