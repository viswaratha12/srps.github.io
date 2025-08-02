import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Pill, Stethoscope, Heart, Users, Truck, Clock } from "lucide-react"

const services = [
  {
    icon: Pill,
    title: "Prescription Medicines",
    description: "Wide range of prescription medications from trusted brands with proper verification.",
  },
  {
    icon: Heart,
    title: "Health Checkups",
    description: "Basic health monitoring services including BP, sugar level, and weight checks.",
  },
  {
    icon: Stethoscope,
    title: "Consultation",
    description: "Expert pharmacist consultation for medication guidance and health advice.",
  },
  {
    icon: Users,
    title: "Family Care",
    description: "Comprehensive healthcare solutions for the entire family's medical needs.",
  },
  {
    icon: Truck,
    title: "Home Delivery",
    description: "Fast and reliable medicine delivery service to your doorstep.",
  },
  {
    icon: Clock,
    title: "Emergency Service",
    description: "24/7 emergency medicine availability for urgent healthcare needs.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive healthcare services designed to meet all your medical and wellness needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
