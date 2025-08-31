"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Heart, Users, Award, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const featuredDresses = [
    {
      id: "1",
      name: "Váy Công Chúa Pha Lê",
      image: "/images/wedding-dress-1.png",
      price: 2500000,
      category: "Váy hiện đại",
      isHot: true,
    },
    {
      id: "2",
      name: "Áo Dài Cưới Truyền Thống",
      image: "/images/wedding-dress-2.png",
      price: 1800000,
      category: "Áo dài cưới",
      isNew: true,
    },
    {
      id: "3",
      name: "Váy Mermaid Sang Trọng",
      image: "/images/wedding-dress-3.png",
      price: 3200000,
      category: "Váy hiện đại",
      isPopular: true,
    },
    {
      id: "4",
      name: "Suit Chú Rể Lịch Lãm",
      image: "/images/suit chú rể.webp",
      price: 1500000,
      category: "Suit chú rể",
      isHot: true,
    },
  ];

  const stats = [
    { icon: Heart, label: "Khách hàng hài lòng", value: "2000+" },
    { icon: Users, label: "Cặp đôi đã phục vụ", value: "1500+" },
    { icon: Award, label: "Năm kinh nghiệm", value: "10+" },
    { icon: Sparkles, label: "Bộ sưu tập váy", value: "500+" },
  ];

  // Cập nhật trang chủ với combo ưu đãi và các section mới

  // Thêm combo offers section sau stats section
  const comboOffers = [
    {
      id: "1",
      name: "Combo Cô Dâu Hoàn Hảo",
      description: "Váy cưới + Phụ kiện + Trang điểm",
      originalPrice: 4500000,
      discountPrice: 3200000,
      savings: 1300000,
      accessories: ["Voan cưới", "Giày cưới", "Trang sức", "Hoa cưới"],
      validUntil: "31/12/2024",
      isHot: true,
    },
    {
      id: "2",
      name: "Combo Cặp Đôi",
      description: "Váy cưới + Suit chú rể + Phụ kiện",
      originalPrice: 5000000,
      discountPrice: 3800000,
      savings: 1200000,
      accessories: ["Cà vạt", "Giày tây", "Voan cưới", "Hoa cài áo"],
      validUntil: "31/12/2024",
      isHot: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-pink-600 via-rose-500 to-pink-700 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Váy Cưới Trong Mơ
              <br />
              <span className="text-pink-200">Cho Ngày Trọng Đại</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-pink-100 max-w-3xl mx-auto">
              Hơn 500 mẫu váy cưới cao cấp, từ truyền thống đến hiện đại. Dịch
              vụ thuê váy chuyên nghiệp với giá cả hợp lý.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-pink-600 hover:bg-pink-50 text-lg px-8 py-3"
                onClick={() => onPageChange("catalog")}
              >
                Xem Bộ Sưu Tập
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-pink-600 text-lg px-8 py-3 bg-transparent"
              >
                Liên Hệ Tư Vấn
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-pink-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Combo Offers */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              🎉 Combo Ưu Đãi Đặc Biệt
            </h2>
            <p className="text-xl text-pink-100 max-w-2xl mx-auto">
              Tiết kiệm hơn khi thuê combo - Tặng kèm phụ kiện cao cấp
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {comboOffers.map((combo) => (
              <Card
                key={combo.id}
                className="bg-white text-gray-900 hover:shadow-2xl transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{combo.name}</h3>
                      <p className="text-gray-600">{combo.description}</p>
                    </div>
                    {combo.isHot && <Badge className="bg-red-500">HOT</Badge>}
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl font-bold text-pink-600">
                        {combo.discountPrice.toLocaleString("vi-VN")}đ
                      </span>
                      <span className="text-lg text-gray-500 line-through">
                        {combo.originalPrice.toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                    <p className="text-green-600 font-medium">
                      Tiết kiệm: {combo.savings.toLocaleString("vi-VN")}đ
                    </p>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Bao gồm:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {combo.accessories.map((item, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                      Có hiệu lực đến: {combo.validUntil}
                    </p>
                    <Button className="bg-pink-600 hover:bg-pink-700">
                      Đặt ngay
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dresses */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Bộ Sưu Tập Nổi Bật
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Những mẫu váy được yêu thích nhất, từ các nhà thiết kế hàng đầu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDresses.map((dress, index) => (
              <Card
                key={dress.id}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <Image
                      src={dress.image}
                      alt={dress.name}
                      width={250}
                      height={300}
                      className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                      priority={index === 0}
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {dress.isHot && <Badge className="bg-red-500">HOT</Badge>}
                      {dress.isNew && (
                        <Badge className="bg-green-500">MỚI</Badge>
                      )}
                      {dress.isPopular && (
                        <Badge className="bg-blue-500">PHỔ BIẾN</Badge>
                      )}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-pink-600 transition-colors">
                      {dress.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {dress.category}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-pink-600">
                        {dress.price.toLocaleString("vi-VN")}đ
                      </span>
                      <div className="flex items-center text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">4.9</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              onClick={() => onPageChange("catalog")}
              className="bg-pink-600 hover:bg-pink-700"
            >
              Xem Tất Cả Váy Cưới
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Promotion Banner */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            🎉 Ưu Đãi Đặc Biệt Tháng 12
          </h2>
          <p className="text-xl mb-8 text-pink-100">
            Giảm 20% cho combo váy cưới + suit chú rể. Tặng kèm phụ kiện cao
            cấp!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-pink-600 hover:bg-pink-50"
            >
              Đặt Ngay
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-pink-600 bg-transparent"
            >
              Xem Chi Tiết
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dịch Vụ Của Chúng Tôi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Thuê Váy Cưới</h3>
              <p className="text-gray-600">
                Hơn 500 mẫu váy cưới từ truyền thống đến hiện đại, phù hợp với
                mọi phong cách và ngân sách.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4">
                Tư Vấn Chuyên Nghiệp
              </h3>
              <p className="text-gray-600">
                Đội ngũ stylist giàu kinh nghiệm sẽ tư vấn và hỗ trợ bạn chọn
                được bộ váy hoàn hảo nhất.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-10 w-10 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Phụ Kiện Đầy Đủ</h3>
              <p className="text-gray-600">
                Cung cấp đầy đủ phụ kiện: voan, giày, trang sức, hoa cưới để
                hoàn thiện vẻ đẹp của bạn.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
