"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  Users,
  AlertTriangle,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  onSnapshot,
  collection as fsCollection,
  getDocs,
} from "firebase/firestore";
import { db } from "@/lib/utils";

export function AdminReports() {
  const [monthlyRevenue, setMonthlyRevenue] = useState<any[]>([]);
  const [popularDresses, setPopularDresses] = useState<any[]>([]);
  const [damagedDresses, setDamagedDresses] = useState<any[]>([]);
  const [vipCustomers, setVipCustomers] = useState<any[]>([]);
  const [orderStatus, setOrderStatus] = useState<any[]>([]);

  useEffect(() => {
    // Lắng nghe realtime cả 3 collection
    const unsubs = [
      onSnapshot(fsCollection(db, "orders"), () => fetchReports()),
      onSnapshot(fsCollection(db, "dresses"), () => fetchReports()),
      onSnapshot(fsCollection(db, "users"), () => fetchReports()),
    ];
    async function fetchReports() {
      // Lấy tất cả đơn thuê
      const ordersSnap = await getDocs(fsCollection(db, "orders"));
      const orders = ordersSnap.docs.map((doc) => doc.data());
      // Lấy tất cả váy
      const dressesSnap = await getDocs(fsCollection(db, "dresses"));
      const dresses = dressesSnap.docs.map((doc) => doc.data());
      // Lấy tất cả khách hàng
      const usersSnap = await getDocs(fsCollection(db, "users"));
      const users = usersSnap.docs.map((doc) => doc.data());
      // Doanh thu theo tháng
      const revenueByMonth: Record<
        string,
        { revenue: number; orders: number }
      > = {};
      orders.forEach((o: any) => {
        if (!o.createdAt) return;
        const d = new Date(o.createdAt);
        const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
        if (!revenueByMonth[key])
          revenueByMonth[key] = { revenue: 0, orders: 0 };
        revenueByMonth[key].revenue += o.totalPrice || 0;
        revenueByMonth[key].orders += 1;
      });
      const months = Object.entries(revenueByMonth)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([key, val]) => ({
          month: key,
          revenue: val.revenue,
          orders: val.orders,
          growth: 0, // sẽ tính sau nếu cần
        }));
      setMonthlyRevenue(months);
      // Váy thuê nhiều nhất
      const dressStats: Record<
        string,
        {
          name: string;
          category: string;
          rentCount: number;
          revenue: number;
          avgRating?: number;
        }
      > = {};
      orders.forEach((o: any) => {
        (o.dresses || []).forEach((d: any) => {
          if (!dressStats[d.id]) {
            dressStats[d.id] = {
              name: d.name,
              category: d.category,
              rentCount: 0,
              revenue: 0,
            };
          }
          dressStats[d.id].rentCount += 1;
          dressStats[d.id].revenue += o.totalPrice || 0;
        });
      });
      const popular = Object.entries(dressStats)
        .map(([id, d], idx) => ({ rank: idx + 1, ...d }))
        .sort((a, b) => b.rentCount - a.rentCount)
        .slice(0, 5);
      setPopularDresses(popular);
      // Váy hỏng
      const damaged = dresses
        .filter(
          (d: any) => d.status === "need-repair" || d.status === "damaged"
        )
        .map((d: any) => ({
          name: d.name,
          damageCount: d.damageHistory ? d.damageHistory.length : 0,
          repairCost: d.damageHistory
            ? d.damageHistory.reduce(
                (sum: number, h: any) => sum + (h.repairCost || 0),
                0
              )
            : 0,
          lastDamage:
            d.damageHistory && d.damageHistory.length > 0
              ? d.damageHistory[d.damageHistory.length - 1].date
              : "",
          status:
            d.status === "need-repair"
              ? "Đang sửa chữa"
              : d.status === "damaged"
              ? "Không thể sửa"
              : "Đã sửa xong",
        }));
      setDamagedDresses(damaged);
      // Khách hàng VIP
      const vip = users
        .filter((u: any) => u.role === "customer")
        .sort((a, b) => (b.totalSpent || 0) - (a.totalSpent || 0))
        .slice(0, 3)
        .map((u: any, idx: number) => ({
          rank: idx + 1,
          name: u.name,
          phone: u.phone,
          totalOrders: u.totalOrders || 0,
          totalSpent: u.totalSpent || 0,
          vipLevel: u.vipLevel || "Normal",
          lastOrder: u.lastOrder || "",
        }));
      setVipCustomers(vip);
      // Trạng thái đơn hàng
      const statusCount: Record<string, number> = {};
      orders.forEach((o: any) => {
        statusCount[o.status] = (statusCount[o.status] || 0) + 1;
      });
      const totalOrders = orders.length;
      const statusArr = Object.entries(statusCount).map(([status, count]) => ({
        status,
        count,
        percentage:
          totalOrders > 0 ? Math.round((count / totalOrders) * 100) : 0,
        color:
          status === "completed"
            ? "bg-green-500"
            : status === "received"
            ? "bg-blue-500"
            : status === "deposited"
            ? "bg-yellow-500"
            : "bg-red-500",
      }));
      setOrderStatus(statusArr);
    }
    fetchReports();
    return () => unsubs.forEach((unsub) => unsub());
  }, []);

  const getVipBadge = (level: string) => {
    const config = {
      Diamond: "bg-purple-100 text-purple-800",
      Gold: "bg-yellow-100 text-yellow-800",
      Silver: "bg-gray-100 text-gray-800",
      Normal: "bg-blue-100 text-blue-800",
    };
    return (
      <Badge className={config[level as keyof typeof config] || config.Normal}>
        {level}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Thống Kê & Báo Cáo
            </h1>
            <p className="text-gray-600">
              Phân tích hoạt động kinh doanh chi tiết
            </p>
          </div>
          <Select defaultValue="6months">
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Chọn khoảng thời gian" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">1 tháng qua</SelectItem>
              <SelectItem value="3months">3 tháng qua</SelectItem>
              <SelectItem value="6months">6 tháng qua</SelectItem>
              <SelectItem value="1year">1 năm qua</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Revenue Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Doanh thu theo tháng
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyRevenue.map((month, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{month.month}</span>
                      <div className="flex items-center gap-2">
                        {month.growth > 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                        <span
                          className={`text-sm font-medium ${
                            month.growth > 0 ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {month.growth > 0 ? "+" : ""}
                          {month.growth}%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{month.revenue.toLocaleString("vi-VN")}đ</span>
                      <span>{month.orders} đơn hàng</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div
                        className="bg-pink-600 h-2 rounded-full"
                        style={{
                          width: `${(month.revenue / 70000000) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Popular Dresses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Váy được thuê nhiều nhất
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hạng</TableHead>
                    <TableHead>Tên váy</TableHead>
                    <TableHead>Lượt thuê</TableHead>
                    <TableHead>Doanh thu</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {popularDresses.map((dress) => (
                    <TableRow key={dress.rank}>
                      <TableCell>
                        <div className="flex items-center justify-center w-8 h-8 bg-pink-100 text-pink-600 rounded-full font-bold">
                          {dress.rank ?? "?"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm">
                            {dress.name || "?"}
                          </p>
                          <p className="text-xs text-gray-600">
                            {dress.category || "?"}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <p className="font-medium">{dress.rentCount ?? 0}</p>
                          <div className="flex items-center gap-1 text-xs text-yellow-600">
                            <span>★</span>
                            <span>{dress.avgRating ?? "-"}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium text-sm">
                          {(dress.revenue ?? 0).toLocaleString("vi-VN")}đ
                        </p>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Order Status */}
          <Card>
            <CardHeader>
              <CardTitle>Trạng thái đơn hàng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orderStatus.map((status, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full ${status.color}`}
                      ></div>
                      <span className="font-medium">{status.status}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{status.count}</p>
                      <p className="text-sm text-gray-600">
                        {status.percentage}%
                      </p>
                    </div>
                  </div>
                ))}
                <div className="mt-4 pt-4 border-t">
                  <div className="flex h-4 rounded-full overflow-hidden">
                    {orderStatus.map((status, index) => (
                      <div
                        key={index}
                        className={status.color}
                        style={{ width: `${status.percentage}%` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Damaged Dresses */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Váy bị hư hỏng
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tên váy</TableHead>
                    <TableHead>Số lần hỏng</TableHead>
                    <TableHead>Chi phí sửa</TableHead>
                    <TableHead>Trạng thái</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {damagedDresses.map((dress, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <p className="font-medium text-sm">
                          {dress.name || "?"}
                        </p>
                        <p className="text-xs text-gray-600">
                          Lần cuối: {dress.lastDamage || "-"}
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-red-600">
                          {dress.damageCount ?? 0} lần
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium text-sm">
                          {(dress.repairCost ?? 0).toLocaleString("vi-VN")}đ
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            dress.status === "Đã sửa xong"
                              ? "bg-green-100 text-green-800"
                              : dress.status === "Đang sửa chữa"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }
                        >
                          {dress.status || "-"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* VIP Customers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Khách hàng VIP
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hạng</TableHead>
                    <TableHead>Khách hàng</TableHead>
                    <TableHead>Đơn hàng</TableHead>
                    <TableHead>Tổng chi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vipCustomers.map((customer) => (
                    <TableRow key={customer.rank}>
                      <TableCell>
                        <div className="flex items-center justify-center w-8 h-8 bg-yellow-100 text-yellow-600 rounded-full font-bold">
                          {customer.rank ?? "?"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm">
                            {customer.name || "?"}
                          </p>
                          <p className="text-xs text-gray-600">
                            {customer.phone || "?"}
                          </p>
                          {getVipBadge(customer.vipLevel || "Normal")}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-center">
                          <p className="font-medium">
                            {customer.totalOrders ?? 0}
                          </p>
                          <p className="text-xs text-gray-600">
                            Lần cuối: {customer.lastOrder || "-"}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium text-sm">
                          {(customer.totalSpent ?? 0).toLocaleString("vi-VN")}đ
                        </p>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
