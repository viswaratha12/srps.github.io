"use client"

import { useState } from "react"
import { Menu, X, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-blue-600 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Phone className="h-4 w-4 mr-1" />
              <span>+91 98480 55320</span>
            </div>
            <div className="flex items-center">
              <Mail className="h-4 w-4 mr-1" />
              <span>srpsprincipal@gmail.com</span>
            </div>
          </div>
          <Badge className="bg-yellow-500 text-black font-bold">EAMCET CODE: SRPS</Badge>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo and Institute Name */}
          <div className="flex items-center space-x-4">
            <Image src="/placeholder-logo.png" alt="SRIPS Logo" width={60} height={60} className="rounded-full" />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                Sankar Reddy Institute of Pharmaceutical Sciences
              </h1>
              <p className="text-sm text-gray-600">Affiliated to JNTU Kakinada | Approved by AICTE & PCI</p>
              <Badge className="bg-yellow-500 text-black text-xs mt-1">EAMCET CODE: SRPS</Badge>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium">
              About
            </a>
            <a href="#programs" className="text-gray-700 hover:text-blue-600 font-medium">
              Programs
            </a>
            <a href="#facilities" className="text-gray-700 hover:text-blue-600 font-medium">
              Facilities
            </a>
            <a href="#admissions" className="text-gray-700 hover:text-blue-600 font-medium">
              Admissions
            </a>
            <a href="#placements" className="text-gray-700 hover:text-blue-600 font-medium">
              Placements
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium">
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium">
                Home
              </a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium">
                About
              </a>
              <a href="#programs" className="text-gray-700 hover:text-blue-600 font-medium">
                Programs
              </a>
              <a href="#facilities" className="text-gray-700 hover:text-blue-600 font-medium">
                Facilities
              </a>
              <a href="#admissions" className="text-gray-700 hover:text-blue-600 font-medium">
                Admissions
              </a>
              <a href="#placements" className="text-gray-700 hover:text-blue-600 font-medium">
                Placements
              </a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium">
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
