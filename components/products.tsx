import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const productCategories = [
  {
    title: "Prescription Medicines",
    description: "Doctor prescribed medications for various health conditions",
    image: "/placeholder.svg?height=200&width=300&text=Prescription+Medicines",
    items: ["Antibiotics", "Pain Relief", "Chronic Disease", "Specialty Drugs"],
  },
  {
    title: "Over-the-Counter",
    description: "Common medicines available without prescription",
    image: "/placeholder.svg?height=200&width=300&text=OTC+Medicines",
    items: ["Cold & Flu", "Digestive Health", "Pain Relief", "Vitamins"],
  },
  {
    title: "Health & Wellness",
    description: "Products for maintaining good health and wellness",
    image: "/placeholder.svg?height=200&width=300&text=Health+Wellness+Products",
    items: ["Supplements", "Protein Powders", "Immunity Boosters", "Herbal Products"],
  },
  {
    title: "Personal Care",
    description: "Daily care products for personal hygiene and health",
    image: "/placeholder.svg?height=200&width=300&text=Personal+Care+Products",
    items: ["Skincare", "Oral Care", "Hair Care", "Baby Care"],
  },
  {
    title: "Medical Devices",
    description: "Essential medical equipment and monitoring devices",
    image: "/placeholder.svg?height=200&width=300&text=Medical+Devices",
    items: ["BP Monitors", "Glucometers", "Thermometers", "Nebulizers"],
  },
  {
    title: "Ayurvedic & Herbal",
    description: "Traditional and natural healthcare products",
    image: "/placeholder.svg?height=200&width=300&text=Ayurvedic+Herbal+Products",
    items: ["Ayurvedic Medicines", "Herbal Supplements", "Natural Remedies", "Organic Products"],
  },
]

export default function Products() {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Product Range</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive selection of medicines and healthcare products to meet all your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="p-0">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-semibold mb-2">{category.title}</CardTitle>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <ul className="space-y-1 mb-4">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm text-gray-500 flex items-center">
                      <div className="w-1 h-1 bg-green-600 rounded-full mr-2"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full bg-transparent">
                  View Products
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
