import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Search, MapPin, User, Star, Heart, Phone, Scale } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [listingDialogOpen, setListingDialogOpen] = useState(false);
  const { currentUser } = useAuth();

  const { data: listings, isLoading } = useQuery({
    queryKey: ["/api/marketplace", searchTerm, category, location, priceRange],
    enabled: false,
  });

  const mockListings = [
    {
      id: "1",
      cropName: "Organic Tomatoes",
      category: "Vegetables",
      quantity: 500,
      unit: "kg",
      pricePerUnit: 45,
      location: "Ludhiana, Punjab (25 km away)",
      sellerName: "Rajesh Kumar",
      rating: 4.8,
      reviews: 25,
      status: "Available",
      postedAgo: "2 days ago",
      imageUrl: "https://images.unsplash.com/photo-1546470427-e806e4932dcc?w=400&h=200&fit=crop",
    },
    {
      id: "2",
      cropName: "Premium Wheat",
      category: "Grains",
      quantity: 2000,
      unit: "kg",
      pricePerUnit: 22,
      location: "Amritsar, Punjab (45 km away)",
      sellerName: "Harpreet Singh",
      rating: 4.9,
      reviews: 42,
      status: "Available",
      postedAgo: "1 day ago",
      imageUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=200&fit=crop",
    },
    {
      id: "3",
      cropName: "Fresh Green Peas",
      category: "Vegetables",
      quantity: 150,
      unit: "kg",
      pricePerUnit: 80,
      location: "Jalandhar, Punjab (15 km away)",
      sellerName: "Sukhdev Kaur",
      rating: 4.7,
      reviews: 18,
      status: "Limited Stock",
      postedAgo: "3 hours ago",
      imageUrl: "https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?w=400&h=200&fit=crop",
    },
  ];

  const handleSearch = () => {
    console.log("Searching marketplace...");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="marketplace-page">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="page-title">
            Farmer Marketplace
          </h1>
          <p className="text-muted-foreground" data-testid="page-description">
            Buy and sell crops directly with other farmers
          </p>
        </div>

        <Dialog open={listingDialogOpen} onOpenChange={setListingDialogOpen}>
          <DialogTrigger asChild>
            <Button className="mt-4 lg:mt-0" data-testid="button-list-crop">
              <Plus className="w-4 h-4 mr-2" />
              List Your Crop
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md" data-testid="listing-dialog">
            <DialogHeader>
              <DialogTitle>List Your Crop</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="cropName">Crop Name</Label>
                <Input id="cropName" placeholder="e.g., Organic Tomatoes" data-testid="input-crop-name" />
              </div>
              <div>
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" type="number" placeholder="500" data-testid="input-quantity" />
              </div>
              <div>
                <Label htmlFor="price">Price per kg (₹)</Label>
                <Input id="price" type="number" placeholder="45" data-testid="input-price" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe your crop..." data-testid="textarea-description" />
              </div>
              <Button className="w-full" data-testid="button-submit-listing">
                List Crop
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter Bar */}
      <Card className="mb-8" data-testid="search-filters">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-4">
            <Input
              placeholder="Search crops..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search"
            />

            <Select value={category} onValueChange={setCategory} data-testid="select-category">
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="grains">Grains</SelectItem>
                <SelectItem value="vegetables">Vegetables</SelectItem>
                <SelectItem value="fruits">Fruits</SelectItem>
                <SelectItem value="pulses">Pulses</SelectItem>
              </SelectContent>
            </Select>

            <Select value={location} onValueChange={setLocation} data-testid="select-location">
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="50km">Within 50km</SelectItem>
                <SelectItem value="100km">Within 100km</SelectItem>
                <SelectItem value="200km">Within 200km</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priceRange} onValueChange={setPriceRange} data-testid="select-price-range">
              <SelectTrigger>
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under-1000">Under ₹1000</SelectItem>
                <SelectItem value="1000-5000">₹1000-₹5000</SelectItem>
                <SelectItem value="above-5000">Above ₹5000</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={handleSearch} data-testid="button-search">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Crop Listings Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="listings-grid">
        {mockListings.map((listing, index) => (
          <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`listing-card-${index}`}>
            <img
              src={listing.imageUrl}
              alt={listing.cropName}
              className="w-full h-48 object-cover"
              data-testid={`listing-image-${index}`}
            />

            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-card-foreground" data-testid={`listing-title-${index}`}>
                  {listing.cropName}
                </h3>
                <Badge
                  variant={listing.status === "Available" ? "default" : "secondary"}
                  data-testid={`listing-status-${index}`}
                >
                  {listing.status}
                </Badge>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Scale className="w-4 h-4 mr-2" />
                  <span>{listing.quantity} {listing.unit} available</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{listing.location}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <User className="w-4 h-4 mr-2" />
                  <span>{listing.sellerName}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Star className="w-4 h-4 mr-2 text-yellow-500" />
                  <span>{listing.rating} rating ({listing.reviews} reviews)</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-2xl font-bold text-primary" data-testid={`listing-price-${index}`}>
                    ₹{listing.pricePerUnit}
                  </span>
                  <span className="text-muted-foreground">/{listing.unit}</span>
                </div>
                <span className="text-sm text-muted-foreground">{listing.postedAgo}</span>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1" data-testid={`button-contact-${index}`}>
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Seller
                </Button>
                <Button variant="outline" size="icon" data-testid={`button-favorite-${index}`}>
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center mt-8">
        <Button variant="outline" data-testid="button-load-more">
          Load More Listings
        </Button>
      </div>
    </div>
  );
}
