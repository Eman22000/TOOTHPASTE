"use client"
import "../App.css"
import { useState, useEffect } from "react"

export default function Products() {
    const [products, setProducts] = useState([])
    const [expandedProduct, setExpandedProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    // محاكاة جلب البيانات من الباك اند
    useEffect(() => {
        const fetchProducts = async () => {
        // محاكاة API call
        setTimeout(() => {
            const mockProducts = [
            {
                id: 1,
                name: "Chicken Caesar Salad",
                image: "/chicken-caesar-salad.png",
                description: "Grilled chicken, Crouton, lettuce, roumy cheese, Caesarsauce",
                price: "$12.99",
            },
            {
                id: 2,
                name: "Mediterranean Bowl",
                image: "/mediterranean-bowl-with-vegetables.jpg",
                description: "Fresh vegetables, olives, feta cheese, olive oil dressing",
                price: "$10.99",
            },
            {
                id: 3,
                name: "Grilled Salmon",
                image: "/grilled-salmon-with-vegetables.jpg",
                description: "Fresh salmon, grilled vegetables, lemon sauce",
                price: "$18.99",
            },
            {
                id: 4,
                name: "Beef Burger",
                image: "/beef-burger-with-fries.jpg",
                description: "Juicy beef patty, lettuce, tomato, cheese, served with fries",
                price: "$14.99",
            },
            ]
            setProducts(mockProducts)
            setLoading(false)
        }, 1000)
        }

        fetchProducts()
    }, [])

    const toggleDescription = (productId) => {
        setExpandedProduct(expandedProduct === productId ? null : productId)
    }

    if (loading) {
        return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
            </div>
        </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
            {/* العنوان الرئيسي */}
            <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">Products</h1>
            <p className="text-gray-600 text-lg">Discover our most loved dishes</p>
            </div>

            {/* شبكة المنتجات */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center pt-8">
            {products.map((product) => (
                <div
                key={product.id}
                className="bg-white rounded-2xl pt-12 pb-6 px-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 w-full max-w-sm relative"
                onClick={() => toggleDescription(product.id)}
                >
                {/* صورة المنتج مع الشادو */}
                <div className="relative mb-40">
                    <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-32 h-32 md:w-36 md:h-36 object-cover rounded-full shadow-2xl absolute -top-16 left-1/2 transform -translate-x-1/2 border-4 border-white"
                    style={{
                        filter: "drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3))",
                    }}
                    />
                </div>

                {/* اسم المنتج */}
                <h3 className="text-xl font-bold text-blue-700  mb-2 text-center mt-8">{product.name}</h3>

                {/* السعر */}
                <p className="text-lg font-semibold text-gray-800 text-center mb-3">{product.price}</p>

                {/* الوصف القابل للتوسيع */}
                <div
                    className={`overflow-hidden transition-all duration-300 ${
                    expandedProduct === product.id ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                    <div className="border-t border-gray-200 pt-3 mt-3">
                    <p className="text-gray-600 text-sm leading-relaxed text-center">{product.description}</p>
                    </div>
                </div>

                {/* مؤشر التوسيع */}
                <div className="flex justify-center mt-3">
                    <div
                    className={`transform transition-transform duration-300 ${
                        expandedProduct === product.id ? "rotate-180" : ""
                    }`}
                    >
                    <svg className="w-5 h-5 text-blue-700 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    </div>
                </div>
                </div>
            ))}
            </div>

            {/* رسالة في حالة عدم وجود منتجات */}
            {products.length === 0 && !loading && (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products available at the moment.</p>
            </div>
            )}
        </div>
        </div>
    )
}
