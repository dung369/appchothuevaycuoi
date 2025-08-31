"use client";

import { Label } from "@/components/ui/label";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Star,
  Heart,
  Share2,
  CalendarIcon,
  ArrowLeft,
  Check,
} from "lucide-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import Image from "next/image";

interface DressDetailPageProps {
  dressId: string;
  onPageChange: (
    page: string,
    data?: { dressId?: string; bookingData?: unknown }
  ) => void;
}

export function DressDetailPage({
  dressId,
  onPageChange,
}: DressDetailPageProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);

  // Mock data - trong thực tế sẽ fetch từ API
  const dress = {
    id: dressId,
    name: "Váy Công Chúa Pha Lê",
    category: "Váy hiện đại",
    images: [
      "/images/wedding-dress-1.png",
      "/images/wedding-dress-2.png",
      "/images/wedding-dress-3.png",
      "/images/wedding-dress-4.png",
    ],
    description:
      "Váy cưới công chúa với chất liệu pha lê cao cấp, thiết kế tinh tế và sang trọng. Phù hợp cho những cô dâu yêu thích phong cách cổ điển nhưng vẫn hiện đại.",
    material: "Lụa cao cấp, pha lê Swarovski, ren Pháp",
    sizes: ["S", "M", "L"],
    price: 2500000,
    status: "available",
    condition: "new",
    rentCount: 5,
    maxRentCount: 10,
    rating: 4.8,
    reviews: 24,
    features: [
      "Chất liệu cao cấp từ Châu Âu",
      "Thiết kế độc quyền",
      "Có thể điều chỉnh size nhỏ",
      "Bao gồm phụ kiện đi kèm",
      "Dịch vụ tư vấn miễn phí",
    ],
  };

  // Mock unavailable dates
  const unavailableDates = [
    new Date(2024, 11, 15),
    new Date(2024, 11, 16),
    new Date(2024, 11, 22),
    new Date(2024, 11, 23),
    new Date(2024, 11, 29),
    new Date(2024, 11, 30),
  ];

  const isDateUnavailable = (date: Date) => {
    return unavailableDates.some(
      (unavailableDate) =>
        date.toDateString() === unavailableDate.toDateString()
    );
  };

  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;
    const days = Math.ceil(
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    return Math.max(1, days) * dress.price;
  };

  const handleBooking = () => {
    if (!selectedSize || !startDate || !endDate) {
      alert("Vui lòng chọn đầy đủ thông tin");
      return;
    }

    onPageChange("booking", {
      dress,
      selectedSize,
      startDate,
      endDate,
      total: calculateTotal(),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => onPageChange("catalog")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại danh mục
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-white">
              <Image
                src={dress.images[selectedImage] || "/placeholder.svg"}
                alt={dress.name}
                width={500}
                height={600}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {dress.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index
                      ? "border-pink-500"
                      : "border-gray-200"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${dress.name} ${index + 1}`}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-green-500">Có sẵn</Badge>
                <Badge variant="outline">{dress.category}</Badge>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {dress.name}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="ml-1 font-medium">{dress.rating}</span>
                  <span className="ml-1 text-gray-500">
                    ({dress.reviews} đánh giá)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {dress.description}
              </p>
            </div>

            {/* Price */}
            <div className="bg-pink-50 p-4 rounded-lg">
              <div className="text-3xl font-bold text-pink-600 mb-2">
                {dress.price.toLocaleString("vi-VN")}đ
                <span className="text-lg font-normal text-gray-600">/ngày</span>
              </div>
              <p className="text-sm text-gray-600">
                Đã được thuê {dress.rentCount}/{dress.maxRentCount} lần
              </p>
            </div>

            {/* Product Details */}
            <Card>
              <CardHeader>
                <CardTitle>Thông tin chi tiết</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">
                    Chất liệu
                  </Label>
                  <p className="text-gray-600">{dress.material}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">
                    Tình trạng
                  </Label>
                  <p className="text-gray-600">Mới, chưa từng sử dụng</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">
                    Đặc điểm nổi bật
                  </Label>
                  <ul className="mt-2 space-y-1">
                    {dress.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center text-sm text-gray-600"
                      >
                        <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Booking Form */}
            <Card>
              <CardHeader>
                <CardTitle>Đặt thuê váy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Size Selection */}
                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">
                    Chọn size
                  </Label>
                  <Select value={selectedSize} onValueChange={setSelectedSize}>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn size phù hợp" />
                    </SelectTrigger>
                    <SelectContent>
                      {dress.sizes.map((size) => (
                        <SelectItem key={size} value={size}>
                          Size {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date Selection */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">
                      Ngày nhận
                    </Label>
                    <Popover
                      open={showStartCalendar}
                      onOpenChange={setShowStartCalendar}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left bg-transparent"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {startDate
                            ? format(startDate, "dd/MM/yyyy", { locale: vi })
                            : "Chọn ngày"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={startDate}
                          onSelect={(date) => {
                            setStartDate(date);
                            setShowStartCalendar(false);
                          }}
                          disabled={(date) =>
                            date < new Date() || isDateUnavailable(date)
                          }
                          locale={vi}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">
                      Ngày trả
                    </Label>
                    <Popover
                      open={showEndCalendar}
                      onOpenChange={setShowEndCalendar}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left bg-transparent"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {endDate
                            ? format(endDate, "dd/MM/yyyy", { locale: vi })
                            : "Chọn ngày"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={endDate}
                          onSelect={(date) => {
                            setEndDate(date);
                            setShowEndCalendar(false);
                          }}
                          disabled={(date) =>
                            !startDate ||
                            date <= startDate ||
                            isDateUnavailable(date)
                          }
                          locale={vi}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* Calendar Legend */}
                <div className="text-xs text-gray-500 space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-200 rounded"></div>
                    <span>Ngày không có sẵn</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-200 rounded"></div>
                    <span>Ngày có thể đặt</span>
                  </div>
                </div>

                {/* Total Calculation */}
                {startDate && endDate && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span>Số ngày thuê:</span>
                      <span className="font-medium">
                        {Math.ceil(
                          (endDate.getTime() - startDate.getTime()) /
                            (1000 * 60 * 60 * 24)
                        )}{" "}
                        ngày
                      </span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span>Giá thuê/ngày:</span>
                      <span className="font-medium">
                        {dress.price.toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Tổng cộng:</span>
                      <span className="text-pink-600">
                        {calculateTotal().toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleBooking}
                  className="w-full bg-pink-600 hover:bg-pink-700"
                  size="lg"
                  disabled={!selectedSize || !startDate || !endDate}
                >
                  Đặt thuê ngay
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  Bạn sẽ cần đặt cọc 30% tổng giá trị đơn hàng
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
