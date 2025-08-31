"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, CreditCard, Banknote, MapPin, User } from "lucide-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import Image from "next/image";
import type { WeddingDress } from "../../types";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/utils";

interface BookingData {
  dress: WeddingDress;
  selectedSize: string;
  startDate: Date;
  endDate: Date;
  total: number;
}

interface BookingPageProps {
  bookingData: BookingData;
  onPageChange: (page: string, data?: { order: unknown }) => void;
}

export function BookingPage({ bookingData, onPageChange }: BookingPageProps) {
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    cccd: "",
    address: "",
    notes: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("bank-transfer");

  const { dress, selectedSize, startDate, endDate, total } = bookingData;
  const deposit = Math.round(total * 0.3); // 30% deposit
  const remaining = total - deposit;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.email) {
      alert("Vui lòng điền đầy đủ thông tin bắt buộc");
      return;
    }

    // Create order
    const order = {
      id: "ORDER-" + Date.now(),
      customerId: "CUSTOMER-" + Date.now(),
      customer: customerInfo,
      dresses: [dress],
      selectedSize,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      deposit,
      totalPrice: total,
      paymentMethod,
      status: "deposited",
      notes: customerInfo.notes,
      createdAt: new Date().toISOString(),
    };
    await addDoc(collection(db, "orders"), order); // Lưu vào Firestore

    // Redirect to success page
    onPageChange("booking-success", { order });
  };

  const handleInputChange = (field: string, value: string) => {
    setCustomerInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => onPageChange("dress-detail", { dressId: dress.id })}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại chi tiết váy
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Thông tin đơn hàng</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <Image
                    src={dress.images[0] || "/images/wedding-dress-1.png"}
                    alt={dress.name}
                    width={80}
                    height={96}
                    className="w-20 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-sm">{dress.name}</h3>
                    <p className="text-gray-600 text-sm">
                      Size: {selectedSize}
                    </p>
                    <p className="text-gray-600 text-sm">{dress.category}</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Ngày nhận:</span>
                    <span className="font-medium">
                      {format(startDate, "dd/MM/yyyy", { locale: vi })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ngày trả:</span>
                    <span className="font-medium">
                      {format(endDate, "dd/MM/yyyy", { locale: vi })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Số ngày thuê:</span>
                    <span className="font-medium">
                      {Math.ceil(
                        (endDate.getTime() - startDate.getTime()) /
                          (1000 * 60 * 60 * 24)
                      )}{" "}
                      ngày
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Tổng tiền thuê:</span>
                    <span className="font-medium">
                      {total.toLocaleString("vi-VN")}đ
                    </span>
                  </div>
                  <div className="flex justify-between text-pink-600">
                    <span>Tiền đặt cọc (30%):</span>
                    <span className="font-bold">
                      {deposit.toLocaleString("vi-VN")}đ
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Còn lại khi trả:</span>
                    <span>{remaining.toLocaleString("vi-VN")}đ</span>
                  </div>
                </div>

                <div className="bg-pink-50 p-3 rounded-lg text-sm text-pink-800">
                  <p className="font-medium mb-1">Lưu ý quan trọng:</p>
                  <ul className="text-xs space-y-1">
                    <li>• Vui lòng đến cửa hàng để thử váy trước khi nhận</li>
                    <li>
                      • Tiền cọc sẽ được hoàn trả nếu váy không bị hư hỏng
                    </li>
                    <li>• Liên hệ hotline nếu cần thay đổi lịch hẹn</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Thông tin khách hàng
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Họ và tên *</Label>
                      <Input
                        id="name"
                        value={customerInfo.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        placeholder="Nhập họ và tên"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Số điện thoại *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={customerInfo.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        placeholder="Nhập số điện thoại"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={customerInfo.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder="Nhập địa chỉ email"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cccd">CCCD/CMND</Label>
                      <Input
                        id="cccd"
                        value={customerInfo.cccd}
                        onChange={(e) =>
                          handleInputChange("cccd", e.target.value)
                        }
                        placeholder="Nhập số CCCD/CMND"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Địa chỉ</Label>
                    <Input
                      id="address"
                      value={customerInfo.address}
                      onChange={(e) =>
                        handleInputChange("address", e.target.value)
                      }
                      placeholder="Nhập địa chỉ"
                    />
                  </div>

                  <div>
                    <Label htmlFor="notes">Ghi chú</Label>
                    <Textarea
                      id="notes"
                      value={customerInfo.notes}
                      onChange={(e) =>
                        handleInputChange("notes", e.target.value)
                      }
                      placeholder="Ghi chú thêm (nếu có)"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Phương thức thanh toán
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={setPaymentMethod}
                  >
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem
                        value="bank-transfer"
                        id="bank-transfer"
                      />
                      <Label
                        htmlFor="bank-transfer"
                        className="flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <Banknote className="h-5 w-5 text-blue-600" />
                          <div>
                            <div className="font-medium">
                              Chuyển khoản ngân hàng
                            </div>
                            <div className="text-sm text-gray-600">
                              Chuyển khoản qua STK: 0707960459 - MB Bank
                            </div>
                          </div>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash" className="flex-1 cursor-pointer">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-green-600" />
                          <div>
                            <div className="font-medium">
                              Thanh toán tại cửa hàng
                            </div>
                            <div className="text-sm text-gray-600">
                              Thanh toán trực tiếp khi đến nhận váy
                            </div>
                          </div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>

                  {paymentMethod === "bank-transfer" && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">
                        Thông tin chuyển khoản:
                      </h4>
                      <div className="text-sm text-blue-800 space-y-1">
                        <p>
                          <strong>Tên tài khoản:</strong> Váy Cưới Thiên Thần
                        </p>
                        <p>
                          <strong>Số tài khoản:</strong> 0707960459
                        </p>
                        <p>
                          <strong>Ngân hàng:</strong> MB Bank
                        </p>
                        <p>
                          <strong>Số tiền:</strong>{" "}
                          {deposit.toLocaleString("vi-VN")}đ
                        </p>
                        <p>
                          <strong>Nội dung:</strong> {customerInfo.name} -{" "}
                          {dress.name}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Terms and Conditions */}
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Điều khoản và điều kiện:</h4>
                    <div className="text-sm text-gray-600 space-y-2">
                      <p>
                        • Khách hàng có trách nhiệm bảo quản váy trong thời gian
                        thuê
                      </p>
                      <p>
                        • Nếu váy bị hư hỏng, khách hàng sẽ phải bồi thường theo
                        quy định
                      </p>
                      <p>
                        • Tiền cọc sẽ được hoàn trả đầy đủ nếu váy được trả
                        trong tình trạng tốt
                      </p>
                      <p>
                        • Khách hàng cần đến cửa hàng để thử váy trước khi nhận
                      </p>
                      <p>
                        • Thời gian nhận và trả váy theo lịch hẹn đã thỏa thuận
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="terms"
                        required
                        className="rounded"
                      />
                      <Label htmlFor="terms" className="text-sm">
                        Tôi đã đọc và đồng ý với các điều khoản trên
                      </Label>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    onPageChange("dress-detail", { dressId: dress.id })
                  }
                  className="flex-1"
                >
                  Quay lại
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-pink-600 hover:bg-pink-700"
                  size="lg"
                >
                  Xác nhận đặt thuê
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
