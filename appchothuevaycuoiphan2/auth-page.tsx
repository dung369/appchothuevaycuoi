"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Eye, EyeOff, Heart, User, Mail, Lock, Phone } from "lucide-react";
import { useEffect } from "react";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import { firebaseApp } from "@/lib/utils";

interface AuthPageProps {
  onLogin: (userData: { name: string; role: string }) => void;
  initialMode?: "login" | "register";
}

export default function AuthPage({ onLogin, initialMode }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(initialMode !== "register");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = (formData.get("fullName") as string) || "Người dùng";
    const phone = (formData.get("phone") as string) || "";

    const auth = getAuth(firebaseApp);
    const db = getFirestore(firebaseApp);

    try {
      let user;
      if (isLogin) {
        // Đăng nhập
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
        user = userCredential.user;
      } else {
        // Đăng ký
        if (password !== formData.get("confirmPassword")) {
          setError("Mật khẩu xác nhận không khớp.");
          setLoading(false);
          return;
        }
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        user = userCredential.user;
      }

      // Lấy thông tin user từ Firestore
      const userRef = doc(db, "users", email);
      let userSnap = await getDoc(userRef);
      let role = "customer";
      let userData = { name, email, phone, role };
      if (userSnap.exists()) {
        const data = userSnap.data();
        role =
          data.role ||
          (email === "trandaidung44@gmail.com" ? "admin" : "customer");
        userData = {
          ...data,
          email,
          name: data.name || name,
          phone: data.phone || phone,
          role,
        };
      } else {
        // Nếu là email admin thì gán role admin
        if (email === "trandaidung44@gmail.com") role = "admin";
        userData = { name, email, phone, role };
        await setDoc(userRef, userData);
      }
      onLogin({
        name: userData.name,
        role: userData.role,
        email: userData.email,
      });
    } catch (err: any) {
      setError(err.message || "Đã có lỗi xảy ra. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const auth = getAuth(firebaseApp);
    const db = getFirestore(firebaseApp);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const email = user.email || "";
      const name = user.displayName || "Người dùng";
      const phone = user.phoneNumber || "";
      // Lấy thông tin user từ Firestore
      const userRef = doc(db, "users", email);
      let userSnap = await getDoc(userRef);
      let role = "customer";
      let userData = { name, email, phone, role };
      if (userSnap.exists()) {
        const data = userSnap.data();
        role =
          data.role ||
          (email === "trandaidung44@gmail.com" ? "admin" : "customer");
        userData = {
          ...data,
          email,
          name: data.name || name,
          phone: data.phone || phone,
          role,
        };
      } else {
        if (email === "trandaidung44@gmail.com") role = "admin";
        userData = { name, email, phone, role };
        await setDoc(userRef, userData);
      }
      onLogin({
        name: userData.name,
        role: userData.role,
        email: userData.email,
      });
    } catch (err) {
      setError("Đăng nhập Google thất bại!");
    }
  };

  // Social login có thể tích hợp sau nếu muốn
  const handleSocialLogin = (provider: string) => {
    setError(
      "Tính năng này chưa được hỗ trợ. Vui lòng dùng email và mật khẩu."
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-3 rounded-full">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Váy Cưới Thiên Thần
          </h1>
          <p className="text-gray-600">Hệ thống quản lý thuê váy cưới</p>
        </div>

        {/* Form login/register */}
        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-bold text-center">
              {isLogin ? "Đăng nhập" : "Đăng ký tài khoản"}
            </CardTitle>
            <CardDescription className="text-center">
              {isLogin
                ? "Nhập thông tin để truy cập hệ thống"
                : "Tạo tài khoản mới để bắt đầu"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Social Login Buttons */}
            <div className="space-y-3">
              <Button
                type="button"
                variant="outline"
                className="w-full bg-red-600 text-white hover:bg-red-700 border-red-600"
                onClick={handleGoogleLogin}
              >
                <svg
                  className="w-4 h-4 mr-2"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                {isLogin ? "Đăng nhập" : "Đăng ký"} với Google
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Hoặc</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="fullName">Họ và tên</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="fullName"
                      name="fullName"
                      placeholder="Nhập họ và tên"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              )}

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="phone">Số điện thoại</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Nhập số điện thoại"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Nhập địa chỉ email"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mật khẩu</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Nhập mật khẩu"
                    className="pl-10 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Nhập lại mật khẩu"
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {isLogin && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <input
                      id="remember"
                      type="checkbox"
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor="remember" className="text-sm">
                      Ghi nhớ đăng nhập
                    </Label>
                  </div>
                  <Button variant="link" className="px-0 text-sm">
                    Quên mật khẩu?
                  </Button>
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                size="lg"
              >
                {isLogin ? "Đăng nhập" : "Đăng ký"}
              </Button>
            </form>

            {error && (
              <div className="text-red-600 text-sm text-center mb-2">
                {error}
              </div>
            )}
            {loading && (
              <div className="text-pink-600 text-sm text-center mb-2">
                Đang xử lý...
              </div>
            )}

            {/* Demo accounts */}
          </CardContent>

          <CardFooter className="flex flex-col space-y-4">
            <Separator />
            <div className="text-center text-sm text-gray-600">
              {isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"}
              <Button
                variant="link"
                onClick={toggleAuthMode}
                className="px-2 font-semibold text-pink-600 hover:text-pink-700"
              >
                {isLogin ? "Đăng ký ngay" : "Đăng nhập"}
              </Button>
            </div>
          </CardFooter>
        </Card>

        {/* Hướng dẫn tạo tài khoản admin nếu chưa có */}
        <div className="mt-4 p-3 bg-yellow-50 rounded-lg text-xs text-yellow-800">
          <b>Lưu ý:</b> Nếu bạn chưa có tài khoản admin{" "}
          <b>trandaidung44@gmail.com</b>, hãy đăng ký tài khoản này trước (qua
          form đăng ký hoặc tạo thủ công trên Firebase Console &gt;
          Authentication &gt; Add user). Sau đó đăng nhập bằng tài khoản này để
          vào quyền admin.
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>© 2024 Váy Cưới Thiên Thần - Chủ cửa hàng: Đại Dũng</p>
          <p>Hotline: 0707960459</p>
        </div>
      </div>
    </div>
  );
}
