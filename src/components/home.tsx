import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Menu, ShoppingBag, User, X } from "lucide-react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import ProductGrid from "./ProductGrid";

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  // Mock categories for filtering
  const categories = [
    { id: "all", name: "All Products" },
    { id: "fabrics", name: "Fabrics" },
    { id: "accessories", name: "Accessories" },
    { id: "homeware", name: "Homeware" },
    { id: "clothing", name: "Clothing" },
  ];

  // Mock featured artisans
  const featuredArtisans = [
    {
      id: 1,
      name: "Maria Santos",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
      specialty: "Hablon Weaving",
      location: "Miag-ao, Iloilo",
    },
    {
      id: 2,
      name: "Juan Dela Cruz",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=juan",
      specialty: "Bamboo Crafts",
      location: "Pavia, Iloilo",
    },
    {
      id: 3,
      name: "Elena Reyes",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=elena",
      specialty: "Pottery",
      location: "Santa Barbara, Iloilo",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold">Iloilo Artisans</span>
            </Link>
            <nav className="hidden md:flex gap-6">
              <Link to="/" className="text-sm font-medium hover:text-primary">
                Home
              </Link>
              <Link
                to="/marketplace"
                className="text-sm font-medium hover:text-primary"
              >
                Marketplace
              </Link>
              <Link
                to="/artisans"
                className="text-sm font-medium hover:text-primary"
              >
                Artisans
              </Link>
              <Link
                to="/about"
                className="text-sm font-medium hover:text-primary"
              >
                About
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative w-full max-w-sm items-center">
              <Search className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-8 w-[200px] md:w-[300px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0">
                  0
                </Badge>
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden">
          <div className="flex h-16 items-center justify-between px-4 border-b">
            <span className="text-xl font-bold">Iloilo Artisans</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="p-4 space-y-4">
            <div className="relative w-full items-center">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <nav className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-lg font-medium hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/marketplace"
                className="text-lg font-medium hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Marketplace
              </Link>
              <Link
                to="/artisans"
                className="text-lg font-medium hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Artisans
              </Link>
              <Link
                to="/about"
                className="text-lg font-medium hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/auth"
                className="text-lg font-medium hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
            </nav>
          </div>
        </div>
      )}

      <main>
        {/* Hero Section */}
        <section className="relative bg-background">
          <div className="container py-12 md:py-24 lg:py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <motion.h1
                  className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  Discover Iloilo's Finest Craftsmanship
                </motion.h1>
                <motion.p
                  className="text-lg text-muted-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  Explore handcrafted treasures from Iloilo's most talented
                  artisans and weavers, each with a unique story to tell.
                </motion.p>
                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Button size="lg" asChild>
                    <Link to="/marketplace">Shop Now</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link to="/artisans">Meet Our Artisans</Link>
                  </Button>
                </motion.div>
              </div>
              <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1604067073878-c1d0c14e1cd1?w=800&q=80"
                  alt="Iloilo Craftsmanship"
                  className="absolute inset-0 w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="bg-muted/50 py-12">
          <div className="container">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/marketplace?category=${category.id}`}
                  className="bg-background hover:bg-accent rounded-lg p-6 text-center transition-colors"
                >
                  <h3 className="font-medium">{category.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-8">
              <h2 className="text-2xl md:text-3xl font-bold">
                Featured Products
              </h2>
              <Link
                to="/marketplace"
                className="text-primary hover:underline mt-2 md:mt-0"
              >
                View All Products
              </Link>
            </div>
            <ProductGrid limit={8} featured={true} />
          </div>
        </section>

        {/* Artisan Spotlight */}
        <section className="bg-muted/50 py-12 md:py-16">
          <div className="container">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              Artisan Spotlight
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredArtisans.map((artisan) => (
                <Card key={artisan.id} className="overflow-hidden">
                  <div className="aspect-square relative">
                    <img
                      src={artisan.image}
                      alt={artisan.name}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">
                      {artisan.name}
                    </h3>
                    <p className="text-muted-foreground mb-1">
                      {artisan.specialty}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {artisan.location}
                    </p>
                    <Button className="w-full mt-4" variant="outline" asChild>
                      <Link to={`/artisans/${artisan.id}`}>View Profile</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button variant="outline" asChild>
                <Link to="/artisans">Meet All Artisans</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  The Art of Iloilo Weaving
                </h2>
                <p className="text-muted-foreground mb-4">
                  For generations, the skilled weavers of Iloilo have been
                  creating intricate textiles using traditional techniques
                  passed down through families. Each piece tells a story of
                  cultural heritage and artistic excellence.
                </p>
                <p className="text-muted-foreground mb-6">
                  Our marketplace connects these talented artisans directly with
                  customers who appreciate authentic, handcrafted goods and the
                  stories behind them.
                </p>
                <Button asChild>
                  <Link to="/about">Learn More About Our Mission</Link>
                </Button>
              </div>
              <div className="order-1 md:order-2 relative h-[300px] md:h-[400px] rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?w=800&q=80"
                  alt="Iloilo Weaving"
                  className="absolute inset-0 w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="container">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Stay Updated
              </h2>
              <p className="mb-6">
                Subscribe to our newsletter for updates on new artisans,
                products, and stories.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-primary-foreground text-primary"
                />
                <Button variant="secondary">Subscribe</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Iloilo Artisans</h3>
              <p className="text-muted-foreground">
                Connecting talented artisans with customers who value authentic
                craftsmanship.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/marketplace"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Marketplace
                  </Link>
                </li>
                <li>
                  <Link
                    to="/artisans"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Artisans
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/contact"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shipping"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/returns"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Returns & Exchanges
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-foreground hover:text-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-facebook"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                  <span className="sr-only">Facebook</span>
                </a>
                <a href="#" className="text-foreground hover:text-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-instagram"
                  >
                    <rect
                      width="20"
                      height="20"
                      x="2"
                      y="2"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                  <span className="sr-only">Instagram</span>
                </a>
                <a href="#" className="text-foreground hover:text-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-twitter"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                  <span className="sr-only">Twitter</span>
                </a>
              </div>
            </div>
          </div>
          <Separator className="my-8" />
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2023 Iloilo Artisans. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link
                to="/privacy"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
