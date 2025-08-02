import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Eye, BookOpen } from "lucide-react"

export default function MissionVision() {
  return (
    <section className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mission & Vision</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our commitment to excellence in pharmaceutical education and research
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-2xl font-semibold">Mission</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="text-lg font-semibold text-blue-600 mb-3">
                Pharmacy Education: Preparing The Servant Leaders Of Tomorrow
              </h3>
              <p className="text-gray-600">
                Sankar Reddy Institute of Pharmaceutical Sciences exists to advance human health and quality of life by
                imparting value based updated pharmacy education and spiritualism so as to develop professionally
                competent and socially obliged pharmacists with highest nobility & self respect.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-2xl font-semibold">Vision</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="text-gray-600 space-y-3">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>
                    Giving highest priority on personal, professional, social and spiritual development of the student
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>
                    Creating educational experiences that prepare students for research and practice challenges
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>
                    Bolstering infrastructure that fosters continuous quality education and career development
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Seeking Industry Institute Interactions to advance learning science and practice</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* About Pharmacy */}
        <Card className="bg-white">
          <CardHeader>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-2xl font-semibold">About Pharmacy</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Pharmacy as an academic discipline provides exemplary education in a stimulating environment where
              delivery of pharmaceutical knowledge is integrated with multidisciplinary, multifaceted curriculum and
              cutting-edge research in the discovery, development, utilization and evaluation of therapeutic agents.
            </p>
            <p className="text-gray-600">
              The Bachelor of Pharmacy (B.Pharm.) curriculum in India aims towards preparing competent pharmacists
              equipped with knowledge in areas of manufacturing, production, formulation, marketing and research. The
              duration of the B Pharm. program is four years – divided into 8 semesters.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
