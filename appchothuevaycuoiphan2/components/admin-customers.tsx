import { useEffect, useState } from "react";
import { getAllUsers } from "@/lib/firestore-crud";
import { onSnapshot, collection as fsCollection } from "firebase/firestore";
import { db } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { User } from "lucide-react";
import type { Customer } from "@/types";

export function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(fsCollection(db, "users"), (snap) => {
      const all = snap.docs.map((doc) => doc.data());
      setCustomers(all.filter((u: any) => u.role === "customer"));
    });
    return () => unsub();
  }, []);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const getVipBadge = (level: string) => {
    const config: any = {
      diamond: "bg-purple-100 text-purple-800",
      gold: "bg-yellow-100 text-yellow-800",
      silver: "bg-gray-100 text-gray-800",
      normal: "bg-blue-100 text-blue-800",
    };
    return (
      <Badge className={config[level] || config.normal}>
        {level.toUpperCase()}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-pink-600" />
              Quản Lý Khách Hàng
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex flex-col md:flex-row gap-4">
              <Input
                placeholder="Tìm kiếm theo tên, email, SĐT..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="max-w-xs"
              />
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tên khách</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>SĐT</TableHead>
                    <TableHead>Tổng đơn</TableHead>
                    <TableHead>Tổng chi</TableHead>
                    <TableHead>VIP</TableHead>
                    <TableHead>Ngày tạo</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="text-center text-pink-600"
                      >
                        Đang tải...
                      </TableCell>
                    </TableRow>
                  ) : filtered.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="text-center text-gray-500"
                      >
                        Không có khách hàng nào.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filtered.map((c) => (
                      <TableRow key={c.id || c.email}>
                        <TableCell>{c.name || "?"}</TableCell>
                        <TableCell>{c.email || "?"}</TableCell>
                        <TableCell>{c.phone || "?"}</TableCell>
                        <TableCell>{c.totalOrders ?? 0}</TableCell>
                        <TableCell>
                          {(c.totalSpent ?? 0).toLocaleString("vi-VN")}đ
                        </TableCell>
                        <TableCell>
                          {getVipBadge(c.vipLevel || "normal")}
                        </TableCell>
                        <TableCell>
                          {c.createdAt
                            ? new Date(c.createdAt).toLocaleDateString("vi-VN")
                            : ""}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
