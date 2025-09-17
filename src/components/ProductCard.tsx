import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, ShoppingCart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProductCardProps {
  id?: string;
  title?: string;
  price?: number;
  image?: string;
  artisanName?: string;
  artisanImage?: string;
  inStock?: boolean;
  onQuickView?: (id: string) => void;
  onAddToCart?: (id: string) => void;
}

const ProductCard = ({
  id = "1",
  title = "Handwoven Hablon Fabric",
  price = 1200,
  image = "https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?w=600&q=80",
  artisanName = "Maria Santos",
  artisanImage = "",
  inStock = true,
  onQuickView = () => {},
  onAddToCart = () => {},
}: ProductCardProps) => {
  const handleQuickView = () => {
    onQuickView(id);
  };

  const handleAddToCart = () => {
    onAddToCart(id);
  };

  // Get artisan initials for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="h-full bg-background"
    >
      <Card className="h-full flex flex-col overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300">
        <div className="relative overflow-hidden aspect-[3/4] bg-muted">
          <img
            src={image}
            alt={title}
            className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
          />
          <div className="absolute top-2 right-2 flex flex-col gap-2">
            {!inStock && (
              <Badge variant="destructive" className="opacity-90">
                Out of Stock
              </Badge>
            )}
          </div>
        </div>

        <CardContent className="flex-grow p-4">
          <div className="flex items-center gap-2 mb-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={artisanImage} alt={artisanName} />
              <AvatarFallback className="text-xs">
                {getInitials(artisanName)}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">{artisanName}</span>
          </div>
          <h3 className="font-medium text-base mb-1 line-clamp-2">{title}</h3>
          <p className="font-semibold text-primary">
            ₱{price.toLocaleString()}
          </p>
        </CardContent>

        <CardFooter className="p-4 pt-0 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleQuickView}
          >
            <Eye className="h-4 w-4 mr-1" /> Quick View
          </Button>
          <Button
            size="sm"
            className="flex-1"
            disabled={!inStock}
            onClick={handleAddToCart}
          >
            <ShoppingCart className="h-4 w-4 mr-1" /> Add
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
