import React, { useState, useEffect } from "react";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import ProductCard from "./ProductCard";

interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  artisan: {
    name: string;
    id: string;
  };
  category: string;
  available: boolean;
}

interface ProductGridProps {
  products?: Product[];
  title?: string;
  description?: string;
  showFilters?: boolean;
}

const ProductGrid = ({
  products = mockProducts,
  title = "Discover Handcrafted Treasures",
  description = "Explore unique fabrics and crafts made by Iloilo's talented artisans",
  showFilters = true,
}: ProductGridProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Extract unique categories from products
  const categories = [
    "all",
    ...Array.from(new Set(products.map((product) => product.category))),
  ];

  useEffect(() => {
    let result = [...products];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.artisan.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Apply category filter
    if (selectedCategory !== "all") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        // In a real app, you would sort by date
        // Here we're just randomizing for demo purposes
        result.sort(() => Math.random() - 0.5);
        break;
      default:
        // 'featured' - no specific sorting
        break;
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, sortBy, products]);

  return (
    <div className="w-full bg-white py-8 px-4 md:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg text-gray-500">{description}</p>
        </div>

        {showFilters && (
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Search */}
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search products or artisans"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                {/* Category Filter - Desktop */}
                <div className="hidden md:flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Badge
                      key={category}
                      variant={
                        selectedCategory === category ? "default" : "outline"
                      }
                      className="cursor-pointer capitalize"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Badge>
                  ))}
                </div>

                {/* Mobile Filter Toggle */}
                <Button
                  variant="outline"
                  className="md:hidden flex items-center gap-2"
                  onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                >
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>

                {/* Sort Dropdown */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="h-4 w-4" />
                      <SelectValue placeholder="Sort by" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">
                      Price: Low to High
                    </SelectItem>
                    <SelectItem value="price-high">
                      Price: High to Low
                    </SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Mobile Filters - Expandable */}
            {mobileFiltersOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden mt-4 overflow-hidden"
              >
                <p className="font-medium mb-2">Categories</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Badge
                      key={category}
                      variant={
                        selectedCategory === category ? "default" : "outline"
                      }
                      className="cursor-pointer capitalize"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Badge>
                  ))}
                </div>
                <Separator className="my-4" />
              </motion.div>
            )}
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No products found matching your criteria.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSortBy("featured");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

// Mock data for development
const mockProducts: Product[] = [
  {
    id: "1",
    title: "Hablon Table Runner",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?w=800&q=80",
    artisan: { name: "Maria Santos", id: "a1" },
    category: "textiles",
    available: true,
  },
  {
    id: "2",
    title: "Bamboo Serving Tray",
    price: 850,
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80",
    artisan: { name: "Juan Dela Cruz", id: "a2" },
    category: "homeware",
    available: true,
  },
  {
    id: "3",
    title: "Hand-painted Pottery",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=800&q=80",
    artisan: { name: "Elena Reyes", id: "a3" },
    category: "pottery",
    available: false,
  },
  {
    id: "4",
    title: "Woven Basket Set",
    price: 950,
    image:
      "https://images.unsplash.com/photo-1590422749897-47c47673ba0b?w=800&q=80",
    artisan: { name: "Pedro Lim", id: "a4" },
    category: "basketry",
    available: true,
  },
  {
    id: "5",
    title: "Embroidered Pillow Cover",
    price: 750,
    image:
      "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=80",
    artisan: { name: "Maria Santos", id: "a1" },
    category: "textiles",
    available: true,
  },
  {
    id: "6",
    title: "Coconut Shell Lamp",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80",
    artisan: { name: "Juan Dela Cruz", id: "a2" },
    category: "homeware",
    available: true,
  },
  {
    id: "7",
    title: "Handwoven Scarf",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1601379327928-bedfaf9da2d0?w=800&q=80",
    artisan: { name: "Elena Reyes", id: "a3" },
    category: "textiles",
    available: true,
  },
  {
    id: "8",
    title: "Carved Wooden Figurine",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80",
    artisan: { name: "Pedro Lim", id: "a4" },
    category: "woodcraft",
    available: false,
  },
];

export default ProductGrid;
