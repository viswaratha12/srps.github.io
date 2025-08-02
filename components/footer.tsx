import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Globe, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Institute Information */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-4">
              <Image src="/placeholder-logo.png" alt="SRIPS Logo" width={50} height={50} className="rounded-full" />
              <div>
                <h3 className="text-xl font-bold">Sankar Reddy Institute of Pharmaceutical Sciences</h3>
                <Badge className="bg-yellow-500 text-black mt-2">EAMCET CODE: SRPS</Badge>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Under the aegis of Nagarjuna Educational Society, SRIPS has been providing quality pharmaceutical
              education since 1991, preparing competent pharmacists with highest nobility and self-respect.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-blue-400 hover:text-blue-300 cursor-pointer" />
              <Twitter className="h-6 w-6 text-blue-400 hover:text-blue-300 cursor-pointer" />
              <Instagram className="h-6 w-6 text-pink-400 hover:text-pink-300 cursor-pointer" />
              <Linkedin className="h-6 w-6 text-blue-400 hover:text-blue-300 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-300 hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#programs" className="text-gray-300 hover:text-white">
                  Academic Programs
                </a>
              </li>
              <li>
                <a href="#admissions" className="text-gray-300 hover:text-white">
                  Admissions
                </a>
              </li>
              <li>
                <a href="#facilities" className="text-gray-300 hover:text-white">
                  Facilities
                </a>
              </li>
              <li>
                <a href="#placements" className="text-gray-300 hover:text-white">
                  Placements
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-1 text-blue-400" />
                <div>
                  <p className="text-gray-300">Sankar Reddy Institute of Pharmaceutical Sciences</p>
                  <p className="text-gray-300">Kakinada, Andhra Pradesh</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-blue-400" />
                <span className="text-gray-300">+91-8885-123456</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-blue-400" />
                <span className="text-gray-300">info@srips.edu.in</span>
              </div>
              <div className="flex items-center">
                <Globe className="h-5 w-5 mr-2 text-blue-400" />
                <span className="text-gray-300">www.srips.edu.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Sankar Reddy Institute of Pharmaceutical Sciences. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <Badge className="bg-yellow-500 text-black font-bold">EAMCET CODE: SRPS | JNTU Kakinada Affiliated</Badge>
          </div>
        </div>
      </div>
    </footer>
  )
}
