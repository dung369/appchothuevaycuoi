"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Eye, Search, FileText, DollarSign } from "lucide-react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import Image from "next/image";
import type { RentalOrder } from "../../types";
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  onSnapshot,
  collection as fsCollection,
} from "firebase/firestore";
import { db } from "@/lib/utils";

export function AdminOrders() {
  const [orders, setOrders] = useState<RentalOrder[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<RentalOrder | null>(null);
  const [isProcessDialogOpen, setIsProcessDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const unsub = onSnapshot(fsCollection(db, "orders"), (snap) => {
      const data = snap.docs.map((doc) => doc.data() as RentalOrder);
      setOrders(data);
    });
    return () => unsub();
  }, []);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      deposited: {
        label: "Chưa đặt cọc", // Đổi nhãn tại đây
        className: "bg-yellow-100 text-yellow-800",
      },
      received: { label: "Đã nhận", className: "bg-blue-100 text-blue-800" },
      returned: { label: "Đã trả", className: "bg-green-100 text-green-800" },
      completed: {
        label: "Hoàn thành",
        className: "bg-gray-100 text-gray-800",
      },
      cancelled: { label: "Đã hủy", className: "bg-red-100 text-red-800" },
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.phone.includes(searchTerm) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleProcessReturn = async (
    orderId: string,
    damageNotes: string,
    compensationFee: number
  ) => {
    // Cập nhật trạng thái đơn thuê trong Firestore
    const orderRef = doc(db, "orders", orderId);
    await updateDoc(orderRef, {
      status: "completed",
      damageNotes,
      compensationFee,
      remainingAmount: compensationFee, // hoặc cập nhật lại đúng logic nếu cần
      completedAt: new Date().toISOString(),
    });
    // Sau khi cập nhật, fetch lại danh sách đơn thuê
    const snap = await getDocs(collection(db, "orders"));
    const data = snap.docs.map((doc) => doc.data() as RentalOrder);
    setOrders(data);
    setIsProcessDialogOpen(false);
    setSelectedOrder(null);
  };

  const ProcessReturnDialog = () => {
    const [damageNotes, setDamageNotes] = useState("");
    const [compensationFee, setCompensationFee] = useState(0);

    if (!selectedOrder) return null;

    return (
      <Dialog open={isProcessDialogOpen} onOpenChange={setIsProcessDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Xử lý trả đồ - Thanh lý phiếu</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Order Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thông tin phiếu thuê</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Mã phiếu:</strong> {selectedOrder.id}
                  </div>
                  <div>
                    <strong>Khách hàng:</strong> {selectedOrder.customer.name}
                  </div>
                  <div>
                    <strong>SĐT:</strong> {selectedOrder.customer.phone}
                  </div>
                  <div>
                    <strong>Ngày thuê:</strong>{" "}
                    {format(new Date(selectedOrder.startDate), "dd/MM/yyyy", {
                      locale: vi,
                    })}
                  </div>
                  <div>
                    <strong>Ngày trả:</strong>{" "}
                    {format(new Date(selectedOrder.endDate), "dd/MM/yyyy", {
                      locale: vi,
                    })}
                  </div>
                  <div>
                    <strong>Tiền cọc:</strong>{" "}
                    {selectedOrder.deposit.toLocaleString("vi-VN")}đ
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dress List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Danh sách váy thuê</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedOrder.dresses.map((dress) => (
                  <div
                    key={dress.id}
                    className="flex items-center gap-4 p-3 border rounded-lg mb-3"
                  >
                    <Image
                      src={dress.images[0] || "/placeholder.svg"}
                      alt={dress.name}
                      width={80}
                      height={96}
                      className="w-20 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium">{dress.name}</h4>
                      <p className="text-sm text-gray-600">
                        Size: {selectedOrder.selectedSizes[dress.id]}
                      </p>
                      <p className="text-sm text-gray-600">
                        Giá: {dress.price.toLocaleString("vi-VN")}đ
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-green-600 bg-transparent"
                      >
                        ✅ Bình thường
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 bg-transparent"
                      >
                        ❌ Bị rách
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-yellow-600 bg-transparent"
                      >
                        ⚠️ Bẩn cần giặt
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Damage Assessment */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Đánh giá tình trạng và bồi thường
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="damageNotes">
                    Ghi chú về hư hỏng (nếu có)
                  </Label>
                  <Textarea
                    id="damageNotes"
                    value={damageNotes}
                    onChange={(e) => setDamageNotes(e.target.value)}
                    placeholder="Mô tả chi tiết về tình trạng váy khi trả..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="compensationFee">Phí bồi thường (VNĐ)</Label>
                  <Input
                    id="compensationFee"
                    type="number"
                    value={compensationFee}
                    onChange={(e) =>
                      setCompensationFee(Number.parseInt(e.target.value) || 0)
                    }
                    placeholder="0"
                  />
                </div>

                {/* Payment Calculation */}
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <h4 className="font-medium">Tính toán thanh toán:</h4>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>Tổng tiền thuê:</span>
                      <span>
                        {selectedOrder.totalPrice.toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Đã đặt cọc:</span>
                      <span>
                        -{selectedOrder.deposit.toLocaleString("vi-VN")}đ
                      </span>
                    </div>
                    <div className="flex justify-between text-red-600">
                      <span>Phí bồi thường:</span>
                      <span>+{compensationFee.toLocaleString("vi-VN")}đ</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold">
                      <span>Khách cần trả thêm:</span>
                      <span>
                        {(
                          selectedOrder.remainingAmount + compensationFee
                        ).toLocaleString("vi-VN")}
                        đ
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={() => setIsProcessDialogOpen(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Hủy
                  </Button>
                  <Button
                    onClick={() =>
                      handleProcessReturn(
                        selectedOrder.id,
                        damageNotes,
                        compensationFee
                      )
                    }
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    Hoàn tất thanh lý
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Quản Lý Đơn Thuê
            </h1>
            <p className="text-gray-600">Tạo phiếu thuê và xử lý trả đồ</p>
          </div>
          <Button className="bg-pink-600 hover:bg-pink-700">
            <Plus className="h-4 w-4 mr-2" />
            Tạo phiếu thuê mới
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Tìm theo tên, SĐT, mã phiếu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Lọc theo trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="deposited">Đã đặt cọc</SelectItem>
                  <SelectItem value="received">Đã nhận</SelectItem>
                  <SelectItem value="returned">Đã trả</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                  <SelectItem value="cancelled">Đã hủy</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle>
              Danh sách phiếu thuê ({filteredOrders.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã phiếu</TableHead>
                  <TableHead>Khách hàng</TableHead>
                  <TableHead>Váy thuê</TableHead>
                  <TableHead>Ngày thuê</TableHead>
                  <TableHead>Tổng tiền</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div>
                        <p className="font-mono font-medium">{order.id}</p>
                        <p className="text-xs text-gray-500">
                          {order.createdAt
                            ? format(
                                new Date(order.createdAt),
                                "dd/MM/yyyy HH:mm",
                                { locale: vi }
                              )
                            : ""}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {order.customer?.name || "?"}
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.customer?.phone || "?"}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        {(order.dresses || []).map((dress, index) => (
                          <p key={dress.id || index} className="text-sm">
                            {index + 1}. {dress.name || "?"} (Size{" "}
                            {order.selectedSizes?.[dress.id] || "?"})
                          </p>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>
                          {order.startDate
                            ? format(new Date(order.startDate), "dd/MM/yyyy", {
                                locale: vi,
                              })
                            : ""}
                        </p>
                        <p className="text-gray-500">
                          đến{" "}
                          {order.endDate
                            ? format(new Date(order.endDate), "dd/MM/yyyy", {
                                locale: vi,
                              })
                            : ""}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p className="font-medium">
                          {(order.totalPrice || 0).toLocaleString("vi-VN")}đ
                        </p>
                        <p className="text-green-600">
                          Cọc: {(order.deposit || 0).toLocaleString("vi-VN")}đ
                        </p>
                        {order.compensationFee > 0 && (
                          <p className="text-red-600">
                            Bồi thường:{" "}
                            {(order.compensationFee || 0).toLocaleString(
                              "vi-VN"
                            )}
                            đ
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {order.status === "returned" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedOrder(order);
                              setIsProcessDialogOpen(true);
                            }}
                            className="text-green-600"
                          >
                            <DollarSign className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <ProcessReturnDialog />
      </div>
    </div>
  );
}
