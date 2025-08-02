import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Users, Lightbulb, Building, Target, TrendingUp } from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Quality Education & Industry Approach",
    description: "Most preferred B.Pharm college in Andhra Pradesh with industry-oriented curriculum",
  },
  {
    icon: Users,
    title: "Experienced Faculty",
    description: "Highly qualified and experienced faculty with innovative teaching practices",
  },
  {
    icon: Lightbulb,
    title: "Research Aptitude",
    description: "Regular practice school projects and research exposure from B.Pharm III year",
  },
  {
    icon: Building,
    title: "Industry Collaborations",
    description: "Strong institute-industry partnerships for training, industrial visits and placements",
  },
  {
    icon: Target,
    title: "Personality Development",
    description: "Focus on communication skills, computational abilities and overall personality development",
  },
  {
    icon: TrendingUp,
    title: "Campus Recruitment Training",
    description: "Comprehensive training to prepare students for successful placements",
  },
]

const outcomes = [
  "Equip with professional skills for Higher Education",
  "Expertise in Designing and Manufacturing quality Pharmaceutical Dosage forms",
  "Involve in Marketing operations",
  "Establish and maintain Community Pharmacy and Pharmaceutical Industry",
  "Work as Clinical Research Assistants in CROs and Pharmacovigilance Programmes",
  "Work as Pharmacist in Government/Corporate Hospitals",
  "Be part of Drug Regulatory Affairs and Drugs Control Administration",
]

export default function WhySRIPS() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why B.Pharm at Sankar Reddy Institute of Pharmaceutical Sciences
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            The quality education and industry oriented approach makes SRIPS as the most preferred B.Pharm college in
            Andhra Pradesh
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <reason.icon className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg font-semibold">{reason.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Program Outcomes */}
        <Card className="bg-blue-50">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-center">Program Outcomes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {outcomes.map((outcome, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">{outcome}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
