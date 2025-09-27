import React from "react";
import { useEffect, useState } from "react";
const About = () => {
  const [productData, setProductData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchProductData = async () => {
      setLoading(true)
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockData = {
        title: "ELECTRIC TOOTHBRUSH",
        subtitle: "LOREM IPSUM\nDOLOR SIT AMET",
        mainImage: "/electric-toothbrush-with-blue-handle.jpg",
        variants: [
          { color: "white", image: "/white-electric-toothbrush.jpg" },
          { color: "black", image: "/black-electric-toothbrush.jpg" },
        ],
        features: ["WHITE", "SENSITIVE", "DEEP CLEAN"],
        description: [
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        ],
      }

      setProductData(mockData)
      setLoading(false)
    }

    fetchProductData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Glowing circles */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-300 rounded-full opacity-15 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white rounded-full opacity-10 blur-2xl"></div>
      </div>

      {/* Crown Icon */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-10">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-400 rounded-lg flex items-center justify-center shadow-lg">
          <svg className="w-6 h-6 md:w-8 md:h-8 text-yellow-800" fill="currentColor" viewBox="0 0 24 24">
            <path d="M5 16L3 7l5.5 4L12 4l3.5 7L21 7l-2 9H5zm2.7-2h8.6l.9-4.4L14 12l-2-4-2 4-3.2-2.4L7.7 14z" />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen">
          {/* Left Side - Product Image */}
          <div className="relative flex justify-center items-center order-2 lg:order-1">
            {/* Glowing Circle Effect */}
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="w-60 h-60 md:w-80 md:h-80 border-4 border-cyan-300 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute w-72 h-72 md:w-96 md:h-96 border-2 border-blue-300 rounded-full opacity-40"></div>
            </div>

            <div className="relative z-10">
              <img
                src={productData?.mainImage || "/placeholder.svg"}
                alt="Electric Toothbrush"
                className="w-36 h-56 md:w-48 md:h-72 object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="text-white space-y-6 md:space-y-8 order-1 lg:order-2">
            <div className="relative">
              <div className="bg-blue-600 bg-opacity-80 backdrop-blur-sm rounded-2xl px-4 md:px-8 py-3 md:py-4 inline-block">
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-wide">{productData?.title}</h1>
              </div>
            </div>

            <div>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-light opacity-90 mb-4 md:mb-6 whitespace-pre-line">
                {productData?.subtitle}
              </h2>
            </div>

            <div className="grid md:grid-cols-1 xl:grid-cols-2 gap-6 xl:gap-8">
              {/* Left Column - Product Variants and Features */}
              <div className="space-y-6">
                <div className="hidden md:flex gap-4 md:gap-6 items-center">
                  {productData?.variants.map((variant, index) => (
                    <div key={index} className="text-center">
                      <img
                        src={variant.image || "/placeholder.svg"}
                        alt={`${variant.color} Toothbrush`}
                        className="w-8 h-20 md:w-10 md:h-28 object-contain mb-2"
                      />
                    </div>
                  ))}
                </div>

                <div className="hidden md:block space-y-3 md:space-y-4 relative">
                  {productData?.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 md:gap-4 relative">
                      <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-white rounded-full"></div>
                      <span className="text-base md:text-lg font-medium">{feature}</span>
                      <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 hidden xl:block">
                        <svg
                          className="w-6 h-6 text-white opacity-60"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="hidden md:flex justify-start xl:justify-end">
                  <div className="w-12 h-16 md:w-16 md:h-20">
                    <img src="/white-tooth-icon.jpg" alt="Tooth" className="w-full h-full object-contain" />
                  </div>
                </div>
              </div>

              <div className="xl:flex xl:items-start">
                <div className="bg-blue-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-4 md:p-6">
                  {productData?.description.map((paragraph, index) => (
                    <p key={index} className="text-sm md:text-base leading-relaxed opacity-90 mb-3 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
};

export default About;
