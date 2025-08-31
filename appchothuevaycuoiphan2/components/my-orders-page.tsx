import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ShoppingBag } from "lucide-react";
import type { FC } from "react";
import { useEffect, useState } from "react";
import { db } from "@/lib/utils";
import { collection, query, where, getDocs } from "firebase/firestore";

interface MyOrdersPageProps {
  user: { name: string; email: string; role: string } | null;
  onPageChange: (page: string) => void;
}

export const MyOrdersPage: FC<MyOrdersPageProps> = ({ user, onPageChange }) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.email) return;
      setLoading(true);
      const q = query(
        collection(db, "orders"),
        where("userEmail", "==", user.email)
      );
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(data);
      setLoading(false);
    };
    fetchOrders();
  }, [user]);

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-pink-600" />
            Đơn hàng của tôi
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center text-pink-600 py-8">
              Đang tải đơn hàng...
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              Bạn chưa có đơn hàng nào.
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border rounded-lg p-4 bg-gray-50"
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className="font-semibold text-pink-600">
                      {order.id}
                    </div>
                    <div className="text-sm text-gray-500">{order.date}</div>
                  </div>
                  <div className="mb-2">
                    <span className="font-medium">{order.dress}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">
                      Trạng thái: <b>{order.status}</b>
                    </span>
                    <span className="text-pink-600 font-bold">
                      {order.total?.toLocaleString("vi-VN")}đ
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
