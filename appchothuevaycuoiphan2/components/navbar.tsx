"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Heart, Menu, User, LogOut, Settings, ShoppingBag } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  user?: { name: string; role: string } | null;
  onLogout?: () => void;
}

export function Navbar({
  currentPage,
  onPageChange,
  user,
  onLogout,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const customerNavItems = [
    { id: "home", label: "Trang chủ" },
    { id: "catalog", label: "Danh mục váy" },
    { id: "about", label: "Giới thiệu" },
    { id: "contact", label: "Liên hệ" },
  ];

  const adminNavItems = [
    { id: "admin-dashboard", label: "Dashboard" },
    { id: "admin-dresses", label: "Quản lý váy" },
    { id: "admin-orders", label: "Đơn thuê" },
    { id: "admin-customers", label: "Khách hàng" },
    { id: "admin-reports", label: "Báo cáo" },
  ];

  const navItems =
    user?.role === "admin" || user?.role === "staff"
      ? adminNavItems
      : customerNavItems;

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onPageChange("home")}
          >
            <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-2 rounded-full">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Váy Cưới Thiên Thần
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? "text-pink-600 border-b-2 border-pink-600 pb-1"
                    : "text-gray-700 hover:text-pink-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center space-x-2 hover:bg-pink-50"
                  >
                    <div className="bg-pink-100 p-2 rounded-full">
                      <User className="h-4 w-4 text-pink-600" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {user.role === "admin"
                          ? "Quản trị viên"
                          : user.role === "staff"
                          ? "Nhân viên"
                          : "Khách hàng"}
                      </p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500">
                      {user.role === "admin"
                        ? "Quản trị viên"
                        : user.role === "staff"
                        ? "Nhân viên"
                        : "Khách hàng"}
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  {user.role === "customer" && (
                    <>
                      <DropdownMenuItem
                        onClick={() => onPageChange("my-orders")}
                      >
                        <ShoppingBag className="mr-2 h-4 w-4" />
                        Đơn hàng của tôi
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onPageChange("account-settings")}
                      >
                        <Settings className="mr-2 h-4 w-4" />
                        Cài đặt tài khoản
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                    </>
                  )}
                  <DropdownMenuItem onClick={onLogout} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    Đăng xuất
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex gap-2">
                <Button
                  onClick={() => onPageChange("auth")}
                  className="bg-pink-600 hover:bg-pink-700"
                >
                  Đăng nhập
                </Button>
                <Button
                  onClick={() => onPageChange("auth-register")}
                  className="bg-pink-600 hover:bg-pink-700"
                >
                  Đăng ký
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onPageChange(item.id);
                      setIsOpen(false);
                    }}
                    className={`text-left p-2 rounded-md transition-colors ${
                      currentPage === item.id
                        ? "bg-pink-100 text-pink-600"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                {user ? (
                  <div className="pt-4 border-t">
                    <div className="flex items-center space-x-3 mb-4 p-2 bg-pink-50 rounded-lg">
                      <div className="bg-pink-100 p-2 rounded-full">
                        <User className="h-4 w-4 text-pink-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {user.role === "admin"
                            ? "Quản trị viên"
                            : user.role === "staff"
                            ? "Nhân viên"
                            : "Khách hàng"}
                        </p>
                      </div>
                    </div>
                    {user.role === "customer" && (
                      <>
                        <Button
                          variant="ghost"
                          className="w-full justify-start mb-2"
                          onClick={() => onPageChange("my-orders")}
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          Đơn hàng của tôi
                        </Button>
                        <Button
                          variant="ghost"
                          className="w-full justify-start mb-2"
                          onClick={() => onPageChange("account-settings")}
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Cài đặt tài khoản
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      onClick={onLogout}
                      className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Đăng xuất
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => onPageChange("auth")}
                    className="bg-pink-600 hover:bg-pink-700"
                  >
                    Đăng nhập
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
