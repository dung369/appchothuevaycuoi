"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Users,
  Award,
  Star,
  Clock,
  Shield,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

interface AboutPageProps {
  onPageChange: (page: string) => void;
}

export function AboutPage({ onPageChange }: AboutPageProps) {
  const achievements = [
    {
      icon: Users,
      label: "Khách hàng hài lòng",
      value: "2000+",
      color: "text-blue-600",
    },
    {
      icon: Award,
      label: "Năm kinh nghiệm",
      value: "10+",
      color: "text-green-600",
    },
    {
      icon: Heart,
      label: "Cặp đôi đã phục vụ",
      value: "1500+",
      color: "text-pink-600",
    },
    {
      icon: Sparkles,
      label: "Mẫu váy trong bộ sưu tập",
      value: "500+",
      color: "text-purple-600",
    },
  ];

  const services = [
    {
      icon: Heart,
      title: "Thuê Váy Cưới Cao Cấp",
      description:
        "Bộ sưu tập hơn 500 mẫu váy cưới từ các nhà thiết kế hàng đầu, phù hợp với mọi phong cách và ngân sách.",
      features: [
        "Váy truyền thống",
        "Váy hiện đại",
        "Áo dài cưới",
        "Suit chú rể",
      ],
    },
    {
      icon: Users,
      title: "Tư Vấn Chuyên Nghiệp",
      description:
        "Đội ngũ stylist giàu kinh nghiệm sẽ tư vấn và hỗ trợ bạn chọn được bộ váy hoàn hảo nhất cho ngày trọng đại.",
      features: [
        "Tư vấn phong cách",
        "Chọn size phù hợp",
        "Phối màu trang phục",
        "Hỗ trợ 24/7",
      ],
    },
    {
      icon: Sparkles,
      title: "Phụ Kiện Hoàn Hảo",
      description:
        "Cung cấp đầy đủ phụ kiện cưới cao cấp để hoàn thiện vẻ đẹp của bạn trong ngày cưới.",
      features: ["Voan cưới", "Giày cưới", "Trang sức", "Hoa cưới"],
    },
    {
      icon: Shield,
      title: "Cam Kết Chất Lượng",
      description:
        "Tất cả váy cưới đều được vệ sinh, bảo quản cẩn thận và kiểm tra kỹ lưỡng trước khi giao cho khách hàng.",
      features: [
        "Vệ sinh chuyên nghiệp",
        "Bảo quản cẩn thận",
        "Kiểm tra chất lượng",
        "Bảo hiểm hư hỏng",
      ],
    },
  ];

  const testimonials = [
    {
      name: "Nguyễn Thị Mai",
      role: "Cô dâu",
      content:
        "Váy cưới ở đây thực sự tuyệt vời! Chất lượng cao, giá cả hợp lý và dịch vụ tư vấn rất chuyên nghiệp. Tôi đã có một đám cưới hoàn hảo.",
      rating: 5,
      image: "/images/wedding-dress-2.png",
    },
    {
      name: "Trần Văn Hùng",
      role: "Chú rể",
      content:
        "Suit ở đây rất đẹp và vừa vặn. Nhân viên tư vấn nhiệt tình, giúp tôi chọn được bộ suit phù hợp nhất. Rất hài lòng với dịch vụ!",
      rating: 5,
      image: "/images/suit chú rể.webp",
    },
    {
      name: "Lê Thị Hoa",
      role: "Cô dâu",
      content:
        "Tôi đã thuê áo dài cưới ở đây và cảm thấy rất hài lòng. Áo dài được thêu tay tinh xảo, chất liệu cao cấp. Cảm ơn team đã tư vấn tận tình!",
      rating: 5,
      image: "/images/wedding-dress-3.png",
    },
  ];

  const whyChooseUs = [
    {
      title: "Kinh Nghiệm Lâu Năm",
      description:
        "Hơn 10 năm kinh nghiệm trong lĩnh vực cho thuê váy cưới, phục vụ hàng nghìn cặp đôi.",
      icon: Clock,
    },
    {
      title: "Chất Lượng Đảm Bảo",
      description:
        "Tất cả váy cưới đều được nhập khẩu từ các thương hiệu uy tín, đảm bảo chất lượng cao nhất.",
      icon: Shield,
    },
    {
      title: "Giá Cả Hợp Lý",
      description:
        "Mức giá cạnh tranh, nhiều gói ưu đãi và combo tiết kiệm cho các cặp đôi.",
      icon: Heart,
    },
    {
      title: "Dịch Vụ Tận Tâm",
      description:
        "Đội ngũ nhân viên chuyên nghiệp, tư vấn tận tình và hỗ trợ khách hàng 24/7.",
      icon: Users,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-pink-600 via-rose-500 to-pink-700 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Về Chúng Tôi
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-pink-100 max-w-3xl mx-auto">
              Váy Cưới Thiên Thần - Nơi khởi nguồn của những giấc mơ cưới hoàn
              hảo
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Câu Chuyện Của Chúng Tôi
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-pink-600">Váy Cưới Thiên Thần</strong>{" "}
                  được thành lập vào năm 2014 với sứ mệnh mang đến những chiếc
                  váy cưới đẹp nhất cho các cô dâu Việt Nam. Chúng tôi hiểu rằng
                  ngày cưới là một trong những ngày quan trọng nhất trong cuộc
                  đời mỗi người.
                </p>
                <p>
                  Với hơn <strong>10 năm kinh nghiệm</strong> trong ngành, chúng
                  tôi đã phục vụ hơn <strong>1500 cặp đôi</strong> và trở thành
                  một trong những địa chỉ uy tín hàng đầu tại TP. Hồ Chí Minh.
                </p>
                <p>
                  Chúng tôi không chỉ cho thuê váy cưới, mà còn là người bạn
                  đồng hành cùng bạn tạo nên những kỷ niệm đẹp nhất trong ngày
                  trọng đại.
                </p>
              </div>
              <div className="mt-8">
                <Button
                  onClick={() => onPageChange("contact")}
                  className="bg-pink-600 hover:bg-pink-700"
                  size="lg"
                >
                  Liên hệ tư vấn
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/ảnh cửa hàng hoa.png"
                alt="Váy Cưới Thiên Thần"
                width={600}
                height={500}
                className="rounded-lg shadow-2xl"
                priority
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="bg-pink-100 p-3 rounded-full">
                    <Heart className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <p className="font-bold text-2xl text-gray-900">1500+</p>
                    <p className="text-gray-600">Cặp đôi hạnh phúc</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Thành Tựu Của Chúng Tôi
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Những con số ấn tượng chứng minh cho chất lượng dịch vụ của chúng
              tôi
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div
                  className={`bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <achievement.icon
                    className={`h-8 w-8 ${achievement.color}`}
                  />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {achievement.value}
                </div>
                <div className="text-gray-600">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dịch Vụ Của Chúng Tôi
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Chúng tôi cung cấp dịch vụ toàn diện cho ngày cưới hoàn hảo của
              bạn
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-pink-100 p-3 rounded-full flex-shrink-0">
                      <service.icon className="h-6 w-6 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="text-xs"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tại Sao Chọn Chúng Tôi?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Những lý do khiến hàng nghìn cặp đôi tin tưởng lựa chọn dịch vụ
              của chúng tôi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((reason, index) => (
              <div key={index} className="text-center">
                <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <reason.icon className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Khách Hàng Nói Gì Về Chúng Tôi
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Những phản hồi chân thực từ các cặp đôi đã sử dụng dịch vụ của
              chúng tôi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-500 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">
                    &quot;{testimonial.content}&quot;
                  </p>
                  <div className="flex items-center gap-3">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={64}
                      height={64}
                      className="w-16 h-16 rounded-full object-cover border-2 border-pink-500"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Sẵn Sàng Tạo Nên Ngày Cưới Hoàn Hảo?
          </h2>
          <p className="text-xl mb-8 text-pink-100 max-w-2xl mx-auto">
            Hãy để chúng tôi đồng hành cùng bạn tạo nên những kỷ niệm đẹp nhất
            trong ngày trọng đại
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-pink-600 hover:bg-pink-50"
              onClick={() => onPageChange("catalog")}
            >
              Xem bộ sưu tập
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-pink-600 bg-transparent"
              onClick={() => onPageChange("contact")}
            >
              Liên hệ tư vấn
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
