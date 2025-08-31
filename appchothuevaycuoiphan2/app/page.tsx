"use client";

import { useState } from "react";
import type { RentalOrder, WeddingDress } from "../types";
import { Navbar } from "../components/navbar";
import AuthPage from "../auth-page";
import { CatalogPage } from "../components/catalog-page";
import { ContactPage } from "../components/contact-page";
import { DressDetailPage } from "../components/dress-detail-page";
import { BookingPage } from "../components/booking-page";
import { BookingSuccessPage } from "../components/booking-success-page";
import { AdminDashboard } from "../components/admin-dashboard";
// Thêm import cho các trang admin mới
import { AdminDresses } from "../components/admin-dresses";
import { AdminOrders } from "../components/admin-orders";
import { AdminReports } from "../components/admin-reports";
import { AdminCustomers } from "../components/admin-customers";
import { AboutPage } from "../components/about-page";
import { HomePage } from "../components/home-page";
import { MyOrdersPage } from "../components/my-orders-page";
import { AccountSettingsPage } from "../components/account-settings-page";

// Helper types cho từng page
type PageData =
  | { dressId: string }
  | { order: RentalOrder }
  | {
      bookingData: {
        dress: WeddingDress;
        selectedSize: string;
        startDate: Date;
        endDate: Date;
        total: number;
      };
    }
  | null;

export default function Page() {
  const [currentPage, setCurrentPage] = useState("home");
  const [pageData, setPageData] = useState<PageData>(null);
  const [user, setUser] = useState<{
    name: string;
    email: string;
    role: string;
  } | null>(null);

  type PageChangeData =
    | { dressId?: string; bookingData?: unknown; order?: RentalOrder | unknown }
    | {
        dress?: WeddingDress;
        selectedSize?: string;
        startDate?: Date;
        endDate?: Date;
        total?: number;
      }
    | undefined;

  const handlePageChange = (page: string, data?: PageChangeData) => {
    setCurrentPage(page);
    // Map data to correct PageData shape
    if (!data) {
      setPageData(null);
    } else if ("dressId" in data && typeof data.dressId === "string") {
      setPageData({ dressId: data.dressId });
    } else if ("order" in data && data.order) {
      // If order is not a RentalOrder, don't set
      if (
        typeof data.order === "object" &&
        data.order !== null &&
        "id" in data.order &&
        "customerId" in data.order &&
        "dresses" in data.order
      ) {
        setPageData({ order: data.order as RentalOrder });
      } else {
        setPageData(null);
      }
    } else if (
      "dress" in data &&
      "selectedSize" in data &&
      "startDate" in data &&
      "endDate" in data &&
      "total" in data &&
      data.dress &&
      data.selectedSize &&
      data.startDate &&
      data.endDate &&
      typeof data.total === "number"
    ) {
      setPageData({
        bookingData: {
          dress: data.dress,
          selectedSize: data.selectedSize,
          startDate: data.startDate,
          endDate: data.endDate,
          total: data.total,
        },
      });
    } else {
      setPageData(null);
    }
  };

  const handleLogin = (userData: {
    name: string;
    email: string;
    role: string;
  }) => {
    setUser(userData);
    if (userData.role === "admin" || userData.role === "staff") {
      setCurrentPage("admin-dashboard");
    } else {
      setCurrentPage("home");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "auth":
        return <AuthPage onLogin={handleLogin} />;
      case "auth-register":
        return <AuthPage onLogin={handleLogin} initialMode="register" />;
      case "home":
        return <HomePage onPageChange={handlePageChange} />;
      case "catalog":
        return <CatalogPage onPageChange={handlePageChange} />;
      case "contact":
        return <ContactPage />;
      case "dress-detail":
        return (
          <DressDetailPage
            dressId={pageData && "dressId" in pageData ? pageData.dressId : ""}
            onPageChange={handlePageChange}
          />
        );
      case "booking":
        return (
          <BookingPage
            bookingData={
              pageData && "bookingData" in pageData
                ? pageData.bookingData
                : {
                    dress: {
                      id: "",
                      name: "",
                      category: "white-dress",
                      images: [],
                      description: "",
                      material: "",
                      sizes: [],
                      price: 0,
                      status: "available",
                      condition: "new",
                      rentCount: 0,
                      maxRentCount: 0,
                      damageHistory: [],
                      createdAt: "",
                      updatedAt: "",
                    },
                    selectedSize: "",
                    startDate: new Date(),
                    endDate: new Date(),
                    total: 0,
                  }
            }
            onPageChange={handlePageChange}
          />
        );
      case "booking-success":
        return (
          <BookingSuccessPage
            order={pageData && "order" in pageData ? pageData.order : undefined}
            onPageChange={handlePageChange}
          />
        );
      case "admin-dashboard":
        return <AdminDashboard onPageChange={handlePageChange} />;
      // Thêm các case mới trong renderPage function:
      case "admin-dresses":
        return <AdminDresses />;
      case "admin-orders":
        return <AdminOrders />;
      case "admin-reports":
        return <AdminReports />;
      case "admin-customers":
        return <AdminCustomers />;
      case "about":
        return <AboutPage onPageChange={handlePageChange} />;
      case "my-orders":
        return <MyOrdersPage user={user} onPageChange={handlePageChange} />;
      case "account-settings":
        return (
          <AccountSettingsPage user={user} onPageChange={handlePageChange} />
        );
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage !== "auth" && currentPage !== "auth-register" && (
        <Navbar
          currentPage={currentPage}
          onPageChange={handlePageChange}
          user={user}
          onLogout={handleLogout}
        />
      )}
      {renderPage()}
    </div>
  );
}
