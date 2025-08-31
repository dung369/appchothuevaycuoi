"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Package,
  Star,
} from "lucide-react";
import type { WeddingDress } from "@/types";
import Image from "next/image";
import {
  getAllDresses,
  addDress,
  updateDress,
  deleteDress,
} from "@/lib/firestore-crud";
import { onSnapshot, collection as fsCollection } from "firebase/firestore";
import { db } from "@/lib/utils";

function DressStatCard({
  label,
  value,
  icon,
  color,
  desc,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  desc?: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
      <div className={`mb-2 p-2 rounded-full ${color}`}>{icon}</div>
      <div className="text-2xl font-bold text-pink-600 mb-1">{value}</div>
      <div className="text-gray-600 text-sm text-center">{label}</div>
      {desc && <div className="text-xs text-gray-400 mt-1">{desc}</div>}
    </div>
  );
}

export function AdminDresses() {
  const [dresses, setDresses] = useState<WeddingDress[]>([]);
  const [loading, setLoading] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editDress, setEditDress] = useState<WeddingDress | null>(null);

  // Fetch dresses from Firestore
  useEffect(() => {
    setLoading(true);
    const unsub = onSnapshot(fsCollection(db, "dresses"), (snap) => {
      const data = snap.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as WeddingDress)
      );
      setDresses(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      available: {
        label: "Có sẵn",
        className: "bg-green-100 text-green-800",
        icon: CheckCircle,
      },
      rented: {
        label: "Đang thuê",
        className: "bg-blue-100 text-blue-800",
        icon: Eye,
      },
      damaged: {
        label: "Bị hư",
        className: "bg-red-100 text-red-800",
        icon: XCircle,
      },
      maintenance: {
        label: "Bảo trì",
        className: "bg-yellow-100 text-yellow-800",
        icon: AlertTriangle,
      },
      "repair-needed": {
        label: "Cần sửa",
        className: "bg-orange-100 text-orange-800",
        icon: AlertTriangle,
      },
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    if (!config) return null;

    const IconComponent = config.icon;
    return (
      <Badge className={config.className}>
        <IconComponent className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getCategoryLabel = (category: string) => {
    const categories = {
      "white-dress": "Váy trắng",
      "ao-dai": "Áo dài",
      suit: "Suit chú rể",
      accessories: "Phụ kiện",
    };
    return categories[category as keyof typeof categories] || category;
  };

  const filteredDresses = dresses.filter((dress) => {
    const matchesSearch = dress.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || dress.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (dressId: string, newStatus: string) => {
    setLoading(true);
    await updateDress(dressId, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });
    setDresses((prev) =>
      prev.map((dress) =>
        dress.id === dressId
          ? {
              ...dress,
              status: newStatus as WeddingDress["status"],
              updatedAt: new Date().toISOString(),
            }
          : dress
      )
    );
    setLoading(false);
  };

  const handleAddDress = async (formData: FormData) => {
    setLoading(true);
    const newDress: Omit<WeddingDress, "id"> = {
      name: formData.get("name") as string,
      category: formData.get("category") as WeddingDress["category"],
      images: ["/placeholder.svg?height=300&width=250"],
      description: formData.get("description") as string,
      material: formData.get("material") as string,
      sizes: (formData.get("sizes") as string).split(",").map((s) => s.trim()),
      price: Number.parseInt(formData.get("price") as string),
      status: "available",
      condition: "new",
      rentCount: 0,
      maxRentCount: 10,
      damageHistory: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const id = await addDress(newDress);
    setDresses((prev) => [...prev, { ...newDress, id }]);
    setIsAddDialogOpen(false);
    setLoading(false);
  };

  const handleDeleteDress = async (id: string) => {
    if (!window.confirm("Bạn có chắc muốn xóa váy này?")) return;
    setLoading(true);
    await deleteDress(id);
    setDresses((prev) => prev.filter((d) => d.id !== id));
    setLoading(false);
  };

  const DressForm = ({
    dress,
    onSubmit,
  }: {
    dress?: WeddingDress;
    onSubmit: (data: FormData) => void;
  }) => (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(new FormData(e.target as HTMLFormElement));
      }}
      className="space-y-4"
    >
      <div>
        <Label htmlFor="name">Tên váy</Label>
        <Input id="name" name="name" defaultValue={dress?.name} required />
      </div>

      <div>
        <Label htmlFor="category">Loại váy</Label>
        <Select name="category" defaultValue={dress?.category}>
          <SelectTrigger>
            <SelectValue placeholder="Chọn loại váy" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="white-dress">Váy trắng</SelectItem>
            <SelectItem value="ao-dai">Áo dài</SelectItem>
            <SelectItem value="suit">Suit chú rể</SelectItem>
            <SelectItem value="accessories">Phụ kiện</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="description">Mô tả</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={dress?.description}
          required
        />
      </div>

      <div>
        <Label htmlFor="material">Chất liệu</Label>
        <Input
          id="material"
          name="material"
          defaultValue={dress?.material}
          required
        />
      </div>

      <div>
        <Label htmlFor="sizes">Size (cách nhau bởi dấu phẩy)</Label>
        <Input
          id="sizes"
          name="sizes"
          defaultValue={dress?.sizes.join(", ")}
          placeholder="S, M, L, XL"
          required
        />
      </div>

      <div>
        <Label htmlFor="price">Giá thuê (VNĐ)</Label>
        <Input
          id="price"
          name="price"
          type="number"
          defaultValue={dress?.price}
          required
        />
      </div>

      <Button type="submit" className="w-full">
        {dress ? "Cập nhật" : "Thêm váy"}
      </Button>
    </form>
  );

  // Thống kê số liệu thật (fix: kiểm tra kỹ trường status, rentCount, maxRentCount)
  const total = dresses.length;
  const available = dresses.filter(
    (d) => (d.status || "").toLowerCase() === "available"
  ).length;
  const rented = dresses.filter(
    (d) => (d.status || "").toLowerCase() === "rented"
  ).length;
  const needRepair = dresses.filter((d) =>
    ["damaged", "need-repair", "repair-needed", "maintenance"].includes(
      (d.status || "").toLowerCase()
    )
  ).length;
  const maxRented = dresses.filter((d) => {
    const rentCount =
      typeof d.rentCount === "number"
        ? d.rentCount
        : parseInt(d.rentCount) || 0;
    const maxRentCount =
      typeof d.maxRentCount === "number"
        ? d.maxRentCount
        : parseInt(d.maxRentCount) || 9999;
    return rentCount >= maxRentCount;
  }).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Thống kê nhanh realtime */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <DressStatCard
            label="Tổng váy"
            value={total}
            icon={<Package className="h-6 w-6" />}
            color="bg-pink-100 text-pink-600"
            desc="Tất cả váy trong kho"
          />
          <DressStatCard
            label="Có sẵn"
            value={available}
            icon={<CheckCircle className="h-6 w-6" />}
            color="bg-green-100 text-green-600"
            desc="Sẵn sàng cho thuê"
          />
          <DressStatCard
            label="Đang thuê"
            value={rented}
            icon={<Eye className="h-6 w-6" />}
            color="bg-blue-100 text-blue-600"
            desc="Đang được khách thuê"
          />
          <DressStatCard
            label="Cần bảo trì"
            value={needRepair}
            icon={<AlertTriangle className="h-6 w-6" />}
            color="bg-yellow-100 text-yellow-600"
            desc="Cần sửa chữa/bảo trì"
          />
          <DressStatCard
            label="Đạt max thuê"
            value={maxRented}
            icon={<Star className="h-6 w-6" />}
            color="bg-purple-100 text-purple-600"
            desc="Đã đạt số lần thuê tối đa"
          />
        </div>
        {/* Tiêu đề và nút thêm váy mới */}
        <h2 className="text-2xl font-bold mb-2">Quản Lý Váy Cưới</h2>
        <p className="mb-4 text-gray-600">
          Thêm, sửa, xóa và cập nhật tình trạng váy cưới
        </p>
        <div className="mb-4">
          <Button className="bg-pink-600 hover:bg-pink-700">
            <Plus className="h-4 w-4 mr-2" />
            Thêm váy mới
          </Button>
        </div>
        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Tìm kiếm váy..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Lọc theo trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="available">Có sẵn</SelectItem>
                  <SelectItem value="rented">Đang thuê</SelectItem>
                  <SelectItem value="damaged">Bị hư</SelectItem>
                  <SelectItem value="maintenance">Bảo trì</SelectItem>
                  <SelectItem value="repair-needed">Cần sửa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Dresses Table */}
        <Card>
          <CardHeader>
            <CardTitle>Danh sách váy cưới ({filteredDresses.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ảnh</TableHead>
                  <TableHead>Tên váy</TableHead>
                  <TableHead>Loại</TableHead>
                  <TableHead>Giá thuê</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Lượt thuê</TableHead>
                  <TableHead>Cập nhật trạng thái</TableHead>
                  <TableHead>Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDresses.map((dress) => (
                  <TableRow key={dress.id}>
                    <TableCell>
                      <Image
                        src={dress.images[0] || "/placeholder.svg"}
                        alt={dress.name}
                        width={80}
                        height={96}
                        className="w-20 h-24 object-cover rounded-lg"
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{dress.name}</p>
                        <p className="text-sm text-gray-600">
                          Size: {dress.sizes.join(", ")}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{getCategoryLabel(dress.category)}</TableCell>
                    <TableCell>
                      {dress.price.toLocaleString("vi-VN")}đ
                    </TableCell>
                    <TableCell>{getStatusBadge(dress.status)}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>
                          {dress.rentCount}/{dress.maxRentCount}
                        </p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                          <div
                            className="bg-pink-600 h-2 rounded-full"
                            style={{
                              width: `${
                                (dress.rentCount / dress.maxRentCount) * 100
                              }%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={dress.status}
                        onValueChange={(value) =>
                          handleStatusChange(dress.id, value)
                        }
                      >
                        <SelectTrigger className="w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="available">
                            ✅ Có thể cho thuê
                          </SelectItem>
                          <SelectItem value="rented">👁️ Đang thuê</SelectItem>
                          <SelectItem value="damaged">
                            ❌ Bị hư - không cho thuê
                          </SelectItem>
                          <SelectItem value="repair-needed">
                            🧵 Cần sửa chữa
                          </SelectItem>
                          <SelectItem value="maintenance">
                            ⚠️ Bảo trì
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteDress(dress.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
