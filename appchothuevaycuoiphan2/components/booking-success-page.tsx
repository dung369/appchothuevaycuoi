"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Download,
} from "lucide-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import Image from "next/image";
import type { RentalOrder } from "../../types";

interface BookingSuccessPageProps {
  order: RentalOrder;
  onPageChange: (page: string) => void;
}

export function BookingSuccessPage({
  order,
  onPageChange,
}: BookingSuccessPageProps) {
  const handlePrintOrder = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 p-4 rounded-full">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Đặt thuê thành công!
          </h1>
          <p className="text-gray-600">
            Cảm ơn bạn đã tin tưởng dịch vụ của chúng tôi
          </p>
        </div>

        {/* Order Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Thông tin đơn hàng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Mã đơn hàng:</span>
              <span className="font-mono font-medium">{order.id}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">Ngày đặt:</span>
              <span className="font-medium">
                {format(new Date(order.createdAt), "dd/MM/yyyy HH:mm", {
                  locale: vi,
                })}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">Trạng thái:</span>
              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm">
                Đã đặt cọc
              </span>
            </div>

            <Separator />

            {/* Dress Info */}
            <div>
              <h4 className="font-medium mb-3">Váy đã đặt:</h4>
              <div className="flex gap-4 p-3 bg-gray-50 rounded-lg">
                <Image
                  src={
                    order.dresses[0].images[0] || "/images/wedding-dress-1.png"
                  }
                  alt={order.dresses[0].name}
                  width={64}
                  height={80}
                  className="w-16 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h5 className="font-medium">{order.dresses[0].name}</h5>
                  <p className="text-sm text-gray-600">
                    Size: {order.selectedSize}
                  </p>
                  <p className="text-sm text-gray-600">
                    {order.dresses[0].category}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Rental Period */}
            <div>
              <h4 className="font-medium mb-3">Thời gian thuê:</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Ngày nhận</p>
                    <p className="font-medium">
                      {format(new Date(order.startDate), "dd/MM/yyyy", {
                        locale: vi,
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Ngày trả</p>
                    <p className="font-medium">
                      {format(new Date(order.endDate), "dd/MM/yyyy", {
                        locale: vi,
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Payment Info */}
            <div>
              <h4 className="font-medium mb-3">Thông tin thanh toán:</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tổng tiền thuê:</span>
                  <span>{order.totalPrice.toLocaleString("vi-VN")}đ</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Đã đặt cọc:</span>
                  <span className="font-medium">
                    {order.deposit.toLocaleString("vi-VN")}đ
                  </span>
                </div>
                <div className="flex justify-between text-orange-600">
                  <span>Còn lại khi trả:</span>
                  <span className="font-medium">
                    {(order.totalPrice - order.deposit).toLocaleString("vi-VN")}
                    đ
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Thông tin khách hàng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gray-500" />
              <span>{order.customer.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gray-500" />
              <span>{order.customer.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gray-500" />
              <span>{order.customer.email}</span>
            </div>
            {order.customer.address && (
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span>{order.customer.address}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Các bước tiếp theo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="bg-pink-100 text-pink-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium">
                  1
                </div>
                <div>
                  <p className="font-medium">Xác nhận thanh toán</p>
                  <p className="text-sm text-gray-600">
                    Chúng tôi sẽ liên hệ xác nhận sau khi nhận được thanh toán
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-pink-100 text-pink-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium">
                  2
                </div>
                <div>
                  <p className="font-medium">Đến cửa hàng thử váy</p>
                  <p className="text-sm text-gray-600">
                    Vui lòng đến cửa hàng để thử váy và điều chỉnh size (nếu
                    cần)
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-pink-100 text-pink-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium">
                  3
                </div>
                <div>
                  <p className="font-medium">Nhận váy theo lịch hẹn</p>
                  <p className="text-sm text-gray-600">
                    Nhận váy vào ngày{" "}
                    {format(new Date(order.startDate), "dd/MM/yyyy", {
                      locale: vi,
                    })}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="text-center">
              <h4 className="font-medium mb-2">Cần hỗ trợ?</h4>
              <p className="text-sm text-gray-600 mb-4">
                Liên hệ với chúng tôi nếu bạn có bất kỳ câu hỏi nào
              </p>
              <div className="flex justify-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  <span>0123 456 789</span>
                </div>
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  <span>info@vaycuoi.com</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handlePrintOrder}
            variant="outline"
            className="flex-1 bg-transparent"
          >
            <Download className="h-4 w-4 mr-2" />
            In đơn hàng
          </Button>
          <Button
            onClick={() => onPageChange("home")}
            className="flex-1 bg-pink-600 hover:bg-pink-700"
          >
            Về trang chủ
          </Button>
        </div>
      </div>
    </div>
  );
}
