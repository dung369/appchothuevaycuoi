"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Star, Search, Filter, Heart, Eye } from "lucide-react";
import type { WeddingDress } from "../../types";
import Image from "next/image";

interface CatalogPageProps {
  onPageChange: (page: string, data?: { dressId: string }) => void;
}

export function CatalogPage({ onPageChange }: CatalogPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const mockDresses: WeddingDress[] = [
    {
      id: "1",
      name: "Váy Công Chúa Pha Lê",
      category: "modern",
      images: ["/images/wedding-dress-1.png"],
      description: "Váy cưới công chúa với chất liệu pha lê cao cấp",
      material: "Lụa, pha lê Swarovski",
      sizes: ["S", "M", "L"],
      price: 2500000,
      status: "available",
      condition: "new",
      rentCount: 5,
      maxRentCount: 10,
    },
    {
      id: "2",
      name: "Áo Dài Cưới Truyền Thống",
      category: "ao-dai",
      images: ["/images/wedding-dress-2.png"],
      description: "Áo dài cưới truyền thống với họa tiết thêu tay",
      material: "Lụa tơ tằm, chỉ vàng",
      sizes: ["S", "M", "L", "XL"],
      price: 1800000,
      status: "available",
      condition: "new",
      rentCount: 3,
      maxRentCount: 10,
    },
    {
      id: "3",
      name: "Váy Mermaid Sang Trọng",
      category: "modern",
      images: ["/images/wedding-dress-3.png"],
      description: "Váy cưới dáng mermaid ôm sát, tôn dáng",
      material: "Satin, ren Pháp",
      sizes: ["S", "M", "L"],
      price: 3200000,
      status: "available",
      condition: "used",
      rentCount: 8,
      maxRentCount: 10,
    },
    {
      id: "4",
      name: "Suit Chú Rể Lịch Lãm",
      category: "suit",
      images: ["/images/suit chú rể.webp"],
      description: "Suit chú rể cao cấp, thiết kế hiện đại",
      material: "Wool Ý, lót lụa",
      sizes: ["M", "L", "XL", "XXL"],
      price: 1500000,
      status: "available",
      condition: "new",
      rentCount: 2,
      maxRentCount: 10,
    },
    {
      id: "5",
      name: "Váy Boho Nhẹ Nhàng",
      category: "modern",
      images: ["/images/wedding-dress-4.png"],
      description: "Váy cưới phong cách boho, thoải mái",
      material: "Chiffon, ren cotton",
      sizes: ["S", "M", "L"],
      price: 2000000,
      status: "rented",
      condition: "new",
      rentCount: 1,
      maxRentCount: 10,
    },
    {
      id: "6",
      name: "Váy Vintage Cổ Điển",
      category: "traditional",
      images: ["/images/wedding-dress-6.png"],
      description: "Váy cưới phong cách vintage cổ điển",
      material: "Lụa, ren cổ",
      sizes: ["S", "M"],
      price: 2200000,
      status: "available",
      condition: "used",
      rentCount: 6,
      maxRentCount: 10,
    },
  ];

  const categories = [
    { value: "all", label: "Tất cả" },
    { value: "traditional", label: "Váy truyền thống" },
    { value: "modern", label: "Váy hiện đại" },
    { value: "ao-dai", label: "Áo dài cưới" },
    { value: "suit", label: "Suit chú rể" },
    { value: "accessories", label: "Phụ kiện" },
  ];

  const sizes = [
    { value: "all", label: "Tất cả size" },
    { value: "S", label: "Size S" },
    { value: "M", label: "Size M" },
    { value: "L", label: "Size L" },
    { value: "XL", label: "Size XL" },
    { value: "XXL", label: "Size XXL" },
  ];

  const priceRanges = [
    { value: "all", label: "Tất cả mức giá" },
    { value: "0-1000000", label: "Dưới 1 triệu" },
    { value: "1000000-2000000", label: "1 - 2 triệu" },
    { value: "2000000-3000000", label: "2 - 3 triệu" },
    { value: "3000000+", label: "Trên 3 triệu" },
  ];

  const filteredDresses = mockDresses.filter((dress) => {
    const matchesSearch = dress.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || dress.category === selectedCategory;
    const matchesSize =
      selectedSize === "all" || dress.sizes.includes(selectedSize);

    let matchesPrice = true;
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map((p) => p.replace("+", ""));
      if (max) {
        matchesPrice =
          dress.price >= Number.parseInt(min) &&
          dress.price <= Number.parseInt(max);
      } else {
        matchesPrice = dress.price >= Number.parseInt(min);
      }
    }

    return matchesSearch && matchesCategory && matchesSize && matchesPrice;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-green-500">Có sẵn</Badge>;
      case "rented":
        return <Badge className="bg-yellow-500">Đang thuê</Badge>;
      case "damaged":
        return <Badge className="bg-red-500">Hư hỏng</Badge>;
      case "maintenance":
        return <Badge className="bg-blue-500">Bảo trì</Badge>;
      default:
        return null;
    }
  };

  const getConditionText = (condition: string) => {
    switch (condition) {
      case "new":
        return "Mới";
      case "used":
        return "Đã sử dụng";
      case "minor-damage":
        return "Lỗi nhỏ";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Danh Mục Váy Cưới
          </h1>
          <p className="text-gray-600">
            Khám phá bộ sưu tập váy cưới đa dạng của chúng tôi
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Tìm kiếm váy cưới..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-4">
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Loại váy" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent>
                  {sizes.map((size) => (
                    <SelectItem key={size.value} value={size.value}>
                      {size.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Mức giá" />
                </SelectTrigger>
                <SelectContent>
                  {priceRanges.map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <Filter className="h-4 w-4 mr-2" />
              Bộ lọc
            </Button>
          </div>
        </div>

        {/* Results */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Hiển thị {filteredDresses.length} kết quả
          </p>
          <Select defaultValue="popular">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sắp xếp theo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Phổ biến nhất</SelectItem>
              <SelectItem value="price-low">Giá thấp đến cao</SelectItem>
              <SelectItem value="price-high">Giá cao đến thấp</SelectItem>
              <SelectItem value="newest">Mới nhất</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Dress Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDresses.map((dress) => (
            <Card
              key={dress.id}
              className="group hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={dress.images[0] || "/placeholder.svg"}
                    alt={dress.name}
                    width={300}
                    height={400}
                    className="w-full h-80 object-cover rounded-lg mb-4"
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {getStatusBadge(dress.status)}
                  </div>
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      onClick={() =>
                        onPageChange("dress-detail", { dressId: dress.id })
                      }
                      className="bg-white text-gray-900 hover:bg-gray-100"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Xem chi tiết
                    </Button>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-pink-600 transition-colors">
                    {dress.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">{dress.material}</p>
                  <p className="text-gray-500 text-xs mb-3">
                    Tình trạng: {getConditionText(dress.condition)} • Đã thuê:{" "}
                    {dress.rentCount}/{dress.maxRentCount} lần
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-pink-600">
                      {dress.price.toLocaleString("vi-VN")}đ
                    </span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.8</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 mb-2">Size có sẵn:</p>
                    <div className="flex gap-1">
                      {dress.sizes.map((size) => (
                        <Badge key={size} variant="outline" className="text-xs">
                          {size}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDresses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Không tìm thấy váy cưới phù hợp với tiêu chí tìm kiếm.
            </p>
            <Button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSelectedSize("all");
                setPriceRange("all");
              }}
              className="mt-4"
            >
              Xóa bộ lọc
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
