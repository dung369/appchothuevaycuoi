"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Users,
  Package,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Eye,
  Plus,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  where,
  onSnapshot,
  collection as fsCollection,
} from "firebase/firestore";
import { db } from "@/lib/utils";

interface AdminDashboardProps {
  onPageChange: (page: string, data?: { dressId?: string }) => void;
}

export function AdminDashboard({ onPageChange }: AdminDashboardProps) {
  const [stats, setStats] = useState([
    {
      title: "Tổng đơn thuê",
      value: 0,
      change: "",
      changeType: "increase",
      icon: Package,
    },
    {
      title: "Doanh thu tháng",
      value: 0,
      change: "",
      changeType: "increase",
      icon: DollarSign,
    },
    {
      title: "Khách hàng mới",
      value: 0,
      change: "",
      changeType: "increase",
      icon: Users,
    },
    {
      title: "Váy cần bảo trì",
      value: 0,
      change: "",
      changeType: "warning",
      icon: AlertTriangle,
    },
  ]);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [popularDresses, setPopularDresses] = useState<any[]>([]);

  useEffect(() => {
    // Lắng nghe realtime cả 3 collection
    const unsubs = [
      onSnapshot(fsCollection(db, "orders"), () => fetchStats()),
      onSnapshot(fsCollection(db, "dresses"), () => fetchStats()),
      onSnapshot(fsCollection(db, "users"), () => fetchStats()),
    ];
    async function fetchStats() {
      // Tổng đơn thuê
      const ordersSnap = await getDocs(fsCollection(db, "orders"));
      const orders = ordersSnap.docs.map((doc) => doc.data());
      // Doanh thu tháng (tính tổng totalPrice các đơn trong tháng hiện tại)
      const now = new Date();
      const thisMonth = now.getMonth() + 1;
      const thisYear = now.getFullYear();
      const ordersThisMonth = orders.filter((o: any) => {
        const d = new Date(o.createdAt);
        return d.getMonth() + 1 === thisMonth && d.getFullYear() === thisYear;
      });
      const revenue = ordersThisMonth.reduce(
        (sum: number, o: any) => sum + (o.totalPrice || 0),
        0
      );
      // Khách hàng mới (tạo trong tháng)
      const usersSnap = await getDocs(fsCollection(db, "users"));
      const users = usersSnap.docs.map((doc) => doc.data());
      const newCustomers = users.filter((u: any) => {
        const d = new Date(u.createdAt);
        return (
          d.getMonth() + 1 === thisMonth &&
          d.getFullYear() === thisYear &&
          u.role === "customer"
        );
      });
      // Váy cần bảo trì (có status là 'need-repair' hoặc tương tự)
      const dressesSnap = await getDocs(fsCollection(db, "dresses"));
      const dresses = dressesSnap.docs.map((doc) => doc.data());
      const needRepair = dresses.filter(
        (d: any) => d.status === "need-repair" || d.status === "damaged"
      );
      setStats([
        {
          title: "Tổng đơn thuê",
          value: orders.length,
          change: "",
          changeType: "increase",
          icon: Package,
        },
        {
          title: "Doanh thu tháng",
          value: revenue,
          change: "",
          changeType: "increase",
          icon: DollarSign,
        },
        {
          title: "Khách hàng mới",
          value: newCustomers.length,
          change: "",
          changeType: "increase",
          icon: Users,
        },
        {
          title: "Váy cần bảo trì",
          value: needRepair.length,
          change: "",
          changeType: "warning",
          icon: AlertTriangle,
        },
      ]);
      // Đơn thuê gần đây
      const recent = orders
        .sort(
          (a: any, b: any) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, 4)
        .map((o: any) => ({
          id: o.id,
          customer: o.customer?.name || o.customerId || "",
          dress: o.dresses && o.dresses[0] ? o.dresses[0].name : "",
          date: o.createdAt
            ? new Date(o.createdAt).toLocaleDateString("vi-VN")
            : "",
          status: o.status,
          total: o.totalPrice || 0,
        }));
      setRecentOrders(recent);
      // Váy thuê nhiều nhất
      const dressStats: Record<
        string,
        { name: string; image: string; rentCount: number; revenue: number }
      > = {};
      orders.forEach((o: any) => {
        (o.dresses || []).forEach((d: any) => {
          if (!dressStats[d.id]) {
            dressStats[d.id] = {
              name: d.name,
              image: d.images?.[0] || "",
              rentCount: 0,
              revenue: 0,
            };
          }
          dressStats[d.id].rentCount += 1;
          dressStats[d.id].revenue += o.totalPrice || 0;
        });
      });
      const popular = Object.entries(dressStats)
        .map(([id, d]) => ({ id, ...d }))
        .sort((a, b) => b.rentCount - a.rentCount)
        .slice(0, 3);
      setPopularDresses(popular);
    }
    fetchStats();
    return () => unsubs.forEach((unsub) => unsub());
  }, []);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      deposited: {
        label: "Đã đặt cọc",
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard Quản Trị
          </h1>
          <p className="text-gray-600">Tổng quan hoạt động kinh doanh</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`p-3 rounded-full ${
                      stat.changeType === "warning"
                        ? "bg-orange-100"
                        : "bg-green-100"
                    }`}
                  >
                    <stat.icon
                      className={`h-6 w-6 ${
                        stat.changeType === "warning"
                          ? "text-orange-600"
                          : "text-green-600"
                      }`}
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <span
                    className={`text-sm font-medium ${
                      stat.changeType === "increase"
                        ? "text-green-600"
                        : stat.changeType === "warning"
                        ? "text-orange-600"
                        : "text-red-600"
                    }`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-600 ml-1">
                    so với tháng trước
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Đơn thuê gần đây</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange("admin-orders")}
              >
                Xem tất cả
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">
                          {order.customer}
                        </h4>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        {order.dress}
                      </p>
                      <p className="text-xs text-gray-500">{order.date}</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-medium text-sm">
                        {order.total.toLocaleString("vi-VN")}đ
                      </p>
                      <Button variant="ghost" size="sm" className="mt-1">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Popular Dresses */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Váy được thuê nhiều nhất</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange("admin-dresses")}
              >
                Quản lý váy
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {popularDresses.map((dress, index) => (
                  <div
                    key={dress.id}
                    className="flex items-center gap-4 p-4 border rounded-lg"
                  >
                    <div className="bg-pink-100 text-pink-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <Image
                      src={dress.image}
                      alt={dress.name}
                      width={60}
                      height={60}
                      className="w-12 h-12 object-cover rounded-full border"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{dress.name}</h4>
                      <p className="text-xs text-gray-600">
                        {dress.rentCount} lượt thuê
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">
                        {dress.revenue.toLocaleString("vi-VN")}đ
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Thao tác nhanh</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  onClick={() => onPageChange("admin-dresses")}
                  className="h-20 flex flex-col gap-2"
                  variant="outline"
                >
                  <Plus className="h-6 w-6" />
                  <span className="text-sm">Thêm váy mới</span>
                </Button>

                <Button
                  onClick={() => onPageChange("admin-orders")}
                  className="h-20 flex flex-col gap-2"
                  variant="outline"
                >
                  <Package className="h-6 w-6" />
                  <span className="text-sm">Tạo đơn thuê</span>
                </Button>

                <Button
                  onClick={() => onPageChange("admin-customers")}
                  className="h-20 flex flex-col gap-2"
                  variant="outline"
                >
                  <Users className="h-6 w-6" />
                  <span className="text-sm">Quản lý khách hàng</span>
                </Button>

                <Button
                  onClick={() => onPageChange("admin-reports")}
                  className="h-20 flex flex-col gap-2"
                  variant="outline"
                >
                  <TrendingUp className="h-6 w-6" />
                  <span className="text-sm">Xem báo cáo</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
