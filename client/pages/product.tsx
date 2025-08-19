"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@mui/material"

// Product data from the database structure
const productData = {
  id: 1,
  name: "Energy saving light bulb",
  power: "25W",
  description:
    "Available in 7 watts, 9 watts, 11 watts Spiral Light bulb in B22, bulb switches on instantly, no wait around warm start and flicker free features make for a great all purpose bulb",
  price: 1299,
  quantity: 4,
  brand: "Philips",
  weight: 77,
  height: 12.6,
  width: 6.2,
  length: 6.2,
  model_code: "E27 ES",
  colour: "Cool daylight",
  img_url: "https://i.ibb.co/2nzwxnQ/bulb.png",
}

export default function Product() {
  const [quantity, setQuantity] = useState(1)
  const [basketItems, setBasketItems] = useState(0)

  const handleQuantityChange = (change: number) => {
    setQuantity((prev) => Math.max(1, prev + change))
  }

  const handleAddToCart = () => {
    setBasketItems((prev) => prev + quantity)
  }

  const formatPrice = (priceInPence: number) => {
    return `£${(priceInPence / 100).toFixed(2)}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-800 text-white">
      {/* Header */}
      <header className="flex justify-between items-center p-6">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-light">octopus</span>
          <span className="text-xl font-normal">energy</span>
        </div>
        <div className="relative">
          <div
            className="absolute -top-2 -right-2 bg-pink-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
            title="Basket items"
          >
            {basketItems}
          </div>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
            <path
              d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 13V17C17 18.1 16.1 19 15 19H9C7.9 19 7 18.1 7 17V13M17 13H7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </header>

      <div className="container mx-auto px-6 pb-8">
        {/* Product Image */}
        <div className="bg-white rounded-3xl p-8 mb-6 flex justify-center">
          <Image
            src={productData.img_url || "/placeholder.svg"}
            alt={productData.name}
            width={300}
            height={400}
            className="object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-light mb-2">{productData.name}</h1>
            <p className="text-purple-200 text-sm">
              {productData.power} // Packet of {productData.quantity}
            </p>
          </div>

          {/* Price and Quantity */}
          <div className="flex items-center justify-between">
            <div className="text-3xl font-bold">{formatPrice(productData.price)}</div>
            <div className="flex items-center space-x-3">
              <span className="text-sm">Qty</span>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleQuantityChange(-1)}
                  sx={{
                    minWidth: "40px",
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "#7c3aed",
                    borderColor: "#8b5cf6",
                    color: "white",
                    fontSize: "18px",
                    fontWeight: "bold",
                    "&:hover": {
                      backgroundColor: "#6d28d9",
                      borderColor: "#7c3aed",
                    },
                  }}
                >
                  −
                </Button>
                <span className="w-8 text-center text-lg font-medium" title="Current quantity">
                  {quantity}
                </span>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleQuantityChange(1)}
                  sx={{
                    minWidth: "40px",
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "#ec4899",
                    borderColor: "#f472b6",
                    color: "white",
                    fontSize: "18px",
                    fontWeight: "bold",
                    "&:hover": {
                      backgroundColor: "#db2777",
                      borderColor: "#ec4899",
                    },
                  }}
                >
                  +
                </Button>
              </div>
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button
            variant="contained"
            fullWidth
            onClick={handleAddToCart}
            sx={{
              backgroundColor: "#ec4899",
              color: "white",
              py: 2,
              borderRadius: "16px",
              fontSize: "18px",
              fontWeight: 500,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#db2777",
              },
            }}
          >
            Add to cart
          </Button>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-xl font-light">Description</h2>
            <p className="text-purple-100 leading-relaxed">{productData.description}</p>
          </div>

          {/* Specifications */}
          <div className="space-y-4">
            <h2 className="text-xl font-light">Specifications</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-purple-200">Brand</span>
                <span>{productData.brand}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-200">Item weight (g)</span>
                <span>{productData.weight}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-200">Dimensions (cm)</span>
                <span>
                  {productData.height} x {productData.width} x {productData.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-200">Item Model number</span>
                <span>{productData.model_code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-purple-200">Colour</span>
                <span>{productData.colour}</span>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div className="text-xs text-purple-300 leading-relaxed pt-8">
            Octopus Energy Ltd is a company registered in England and Wales. Registered number: 09263424. Registered
            office: 33 Holborn, London, EC1N 2HT. Trading office: 20-24 Broadwick Street, London, W1F 8HT
          </div>
        </div>
      </div>
    </div>
  )
}

