import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone } from "lucide-react";
import type { FC, FormEvent } from "react";
import { useState, useEffect } from "react";
import { db } from "@/lib/utils";
import { doc, getDoc, setDoc } from "firebase/firestore";

interface AccountSettingsPageProps {
  user: { name: string; email: string; role: string } | null;
  onPageChange: (page: string) => void;
}

export const AccountSettingsPage: FC<AccountSettingsPageProps> = ({ user }) => {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.email) {
      const fetchUser = async () => {
        const ref = doc(db, "users", user.email);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data();
          setName(data.name || "");
          setEmail(data.email || user.email);
          setPhone(data.phone || "");
        } else {
          setEmail(user.email);
        }
      };
      fetchUser();
    }
  }, [user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (user?.email) {
      await setDoc(doc(db, "users", user.email), {
        name,
        email,
        phone,
        role: user.role || "customer",
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-pink-600" />
            Cài đặt tài khoản
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">
                Họ và tên
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  type="email"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Số điện thoại
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-10"
                  type="tel"
                  required
                />
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-pink-600 hover:bg-pink-700"
              disabled={loading}
            >
              Lưu thay đổi
            </Button>
            {success && (
              <div className="text-green-600 text-center text-sm mt-2">
                Đã lưu thành công!
              </div>
            )}
            {loading && (
              <div className="text-pink-600 text-center text-sm mt-2">
                Đang lưu...
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
