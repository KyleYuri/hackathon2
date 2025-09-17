import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Instagram,
  Facebook,
  Youtube,
  QrCode,
  Share2,
  Heart,
} from "lucide-react";

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  available: boolean;
}

interface ArtisanProfileProps {
  id?: string;
  name?: string;
  bio?: string;
  location?: string;
  cooperative?: string;
  profileImage?: string;
  coverImage?: string;
  story?: string;
  products?: Product[];
  contactInfo?: {
    phone?: string;
    email?: string;
    website?: string;
    social?: {
      instagram?: string;
      facebook?: string;
      youtube?: string;
    };
  };
}

const ArtisanProfile = ({
  id = "1",
  name = "Maria Santos",
  bio = "Master weaver with over 20 years of experience in traditional Iloilo weaving techniques. Specializes in intricate hablon patterns and sustainable practices.",
  location = "Miagao, Iloilo",
  cooperative = "Miagao Hablon Weavers Association",
  profileImage = "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
  coverImage = "https://images.unsplash.com/photo-1606297199333-2ac6e4b8d258?w=800&q=80",
  story = "Maria learned weaving from her grandmother at the age of 12. She has dedicated her life to preserving the traditional techniques of hablon weaving while incorporating contemporary designs. Her work has been featured in national exhibitions and she trains young weavers in her community to ensure the craft continues for generations to come.",
  products = [
    {
      id: "p1",
      title: "Hablon Table Runner",
      description: "Handwoven table runner with traditional patterns",
      price: 1200,
      images: [
        "https://images.unsplash.com/photo-1606297199333-2ac6e4b8d258?w=400&q=80",
      ],
      available: true,
    },
    {
      id: "p2",
      title: "Patadyong Wrap",
      description: "Traditional checkered wrap made with natural dyes",
      price: 1500,
      images: [
        "https://images.unsplash.com/photo-1606297199333-2ac6e4b8d258?w=400&q=80",
      ],
      available: true,
    },
    {
      id: "p3",
      title: "Hablon Shawl",
      description: "Elegant shawl with intricate patterns",
      price: 950,
      images: [
        "https://images.unsplash.com/photo-1606297199333-2ac6e4b8d258?w=400&q=80",
      ],
      available: false,
    },
  ],
  contactInfo = {
    phone: "+63 912 345 6789",
    email: "maria.santos@example.com",
    website: "www.mariasantos-hablon.com",
    social: {
      instagram: "@maria_hablon",
      facebook: "MariaSantosHablon",
      youtube: "MariaSantosWeaving",
    },
  },
}: ArtisanProfileProps) => {
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("story");

  return (
    <div className="bg-background w-full max-w-7xl mx-auto p-4 md:p-6">
      {/* Cover Image */}
      <div className="relative w-full h-48 md:h-64 lg:h-80 mb-16 md:mb-20 rounded-lg overflow-hidden">
        <img
          src={coverImage}
          alt={`${name}'s workshop`}
          className="w-full h-full object-cover"
        />

        {/* Profile Image - Positioned over the cover image */}
        <div className="absolute -bottom-12 left-6 md:left-8">
          <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-background">
            <AvatarImage src={profileImage} alt={name} />
            <AvatarFallback>
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Artisan Info */}
      <div className="flex flex-col md:flex-row justify-between mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{name}</h1>
          <div className="flex items-center mt-1 text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{location}</span>
            <span className="mx-2">•</span>
            <span>{cooperative}</span>
          </div>
        </div>
        <div className="flex space-x-2 mt-4 md:mt-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsQrDialogOpen(true)}
          >
            <QrCode className="h-4 w-4 mr-2" />
            QR Code
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm">
            <Heart className="h-4 w-4 mr-2" />
            Follow
          </Button>
        </div>
      </div>

      {/* Bio */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <p className="text-muted-foreground">{bio}</p>
        </CardContent>
      </Card>

      {/* Tabs for Story, Products, and Contact */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="story">Story</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
        </TabsList>

        {/* Story Tab */}
        <TabsContent value="story" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Artisan Story</CardTitle>
              <CardDescription>
                Learn about {name}'s journey and craft
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {story}
                  </p>
                </div>
                <div>
                  <AspectRatio
                    ratio={16 / 9}
                    className="bg-muted rounded-md overflow-hidden"
                  >
                    <iframe
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                      title="Process Video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full object-cover"
                    />
                  </AspectRatio>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Watch {name} demonstrate traditional weaving techniques
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Products Tab */}
        <TabsContent value="products" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Handcrafted Products</CardTitle>
              <CardDescription>Browse {name}'s collection</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {products.map((product) => (
                  <Card key={product.id} className="overflow-hidden">
                    <div className="relative">
                      <AspectRatio ratio={4 / 3}>
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      </AspectRatio>
                      <div className="absolute top-2 right-2">
                        <Badge
                          variant={product.available ? "default" : "outline"}
                        >
                          {product.available ? "Available" : "Sold Out"}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium">{product.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {product.description}
                      </p>
                      <p className="mt-2 font-bold">
                        ₱{product.price.toLocaleString()}
                      </p>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button className="w-full" disabled={!product.available}>
                        {product.available ? "View Details" : "Notify Me"}
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact Tab */}
        <TabsContent value="contact" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>Get in touch with {name}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 mr-3 text-muted-foreground" />
                    <span>{contactInfo.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 mr-3 text-muted-foreground" />
                    <span>{contactInfo.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Globe className="h-5 w-5 mr-3 text-muted-foreground" />
                    <span>{contactInfo.website}</span>
                  </div>
                  <Separator />
                  <div className="pt-2">
                    <h4 className="text-sm font-medium mb-3">Social Media</h4>
                    <div className="flex space-x-4">
                      {contactInfo.social?.instagram && (
                        <Button variant="outline" size="icon" asChild>
                          <a
                            href={`https://instagram.com/${contactInfo.social.instagram.replace("@", "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Instagram className="h-5 w-5" />
                          </a>
                        </Button>
                      )}
                      {contactInfo.social?.facebook && (
                        <Button variant="outline" size="icon" asChild>
                          <a
                            href={`https://facebook.com/${contactInfo.social.facebook}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Facebook className="h-5 w-5" />
                          </a>
                        </Button>
                      )}
                      {contactInfo.social?.youtube && (
                        <Button variant="outline" size="icon" asChild>
                          <a
                            href={`https://youtube.com/@${contactInfo.social.youtube}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Youtube className="h-5 w-5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <h4 className="font-medium mb-2">Workshop Location</h4>
                  <AspectRatio
                    ratio={16 / 9}
                    className="bg-accent rounded-md overflow-hidden"
                  >
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      Map placeholder - Integration with Google Maps or similar
                      service
                    </div>
                  </AspectRatio>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {name}'s workshop is located in {location}. Visitors are
                    welcome by appointment.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* QR Code Dialog */}
      <Dialog open={isQrDialogOpen} onOpenChange={setIsQrDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Share {name}'s Profile</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center p-6">
            <div className="bg-white p-4 rounded-lg">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://example.com/artisan/${id}`}
                alt="QR Code"
                className="w-48 h-48"
              />
            </div>
            <p className="mt-4 text-sm text-center text-muted-foreground">
              Scan this QR code to visit {name}'s profile on your mobile device
              or share with others.
            </p>
            <Button className="mt-4">Download QR Code</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ArtisanProfile;
