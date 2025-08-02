import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, FileText, CreditCard, CheckCircle, AlertCircle } from "lucide-react"

const admissionSteps = [
  {
    icon: FileText,
    title: "Application Form",
    description: "Fill out the online application form with required documents",
  },
  {
    icon: CreditCard,
    title: "Application Fee",
    description: "Pay the application fee through online payment gateway",
  },
  {
    icon: Calendar,
    title: "Entrance Exam / EAMCET",
    description: "Appear for entrance examination or submit valid EAMCET scores",
  },
  {
    icon: CheckCircle,
    title: "Merit List & Counselling",
    description: "Check merit list and complete admission formalities using EAMCET CODE: SRPS",
  },
]

export default function Admissions() {
  return (
    <section id="admissions" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-yellow-500 text-black text-lg px-4 py-2 font-bold">EAMCET CODE: SRPS</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Admissions 2024-25</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join SRIPS and embark on your journey towards a successful career in pharmaceutical sciences
          </p>
        </div>

        {/* EAMCET Code Highlight Box */}
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-lg p-6 mb-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <AlertCircle className="h-8 w-8 text-black" />
            <h3 className="text-2xl font-bold text-black">Important for EAMCET Candidates</h3>
          </div>
          <p className="text-black text-lg mb-4">
            Use <span className="font-bold text-xl">EAMCET CODE: SRPS</span> during AP EAMCET counselling process
          </p>
          <p className="text-black">
            This code is mandatory for seat allotment in Sankar Reddy Institute of Pharmaceutical Sciences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Admission Process */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Admission Process</h3>
            <div className="space-y-6">
              {admissionSteps.map((step, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <step.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{step.title}</h4>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Important Information
                <Badge className="bg-yellow-500 text-black">EAMCET CODE: SRPS</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Eligibility Criteria</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• B.Pharm: 10+2 with PCM/PCB (50% marks)</li>
                  <li>• M.Pharm: B.Pharm degree (55% marks)</li>
                  <li>• Pharm.D: 10+2 with PCB (50% marks)</li>
                  <li>• Ph.D: M.Pharm/M.Sc degree</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Important Dates</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• EAMCET Registration: March 1, 2024</li>
                  <li>• EAMCET Exam: May 2024</li>
                  <li>• EAMCET Counselling: June-July 2024</li>
                  <li>• Direct Admission: March-August 2024</li>
                  <li>• Classes Commence: August 2024</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Admission Routes</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>
                    • <strong>EAMCET:</strong> Use CODE: SRPS during counselling
                  </li>
                  <li>
                    • <strong>Management Quota:</strong> Direct admission available
                  </li>
                  <li>
                    • <strong>NEET:</strong> For Pharm.D program
                  </li>
                </ul>
              </div>

              <div className="pt-4 space-y-2">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Apply for Direct Admission</Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Download EAMCET Information
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
