import { db } from "./utils";
import { collection, addDoc, setDoc, doc } from "firebase/firestore";
import type { WeddingDress, ComboOffer, Customer, RentalOrder } from "../types";

async function seed() {
  // Dresses
  const dresses: WeddingDress[] = [
    {
      id: "1",
      name: "Váy Công Chúa Pha Lê",
      category: "white-dress",
      images: ["/images/wedding-dress-1.png"],
      description: "Váy cưới công chúa với chất liệu pha lê cao cấp",
      material: "Lụa, pha lê Swarovski",
      sizes: ["S", "M", "L"],
      price: 2500000,
      status: "available",
      condition: "new",
      rentCount: 5,
      maxRentCount: 10,
      damageHistory: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "2",
      name: "Áo Dài Cưới Truyền Thống",
      category: "ao-dai",
      images: ["/images/wedding-dress-2.png"],
      description: "Áo dài cưới truyền thống với họa tiết thêu tay",
      material: "Lụa tơ tằm, chỉ vàng",
      sizes: ["S", "M", "L", "XL"],
      price: 1800000,
      status: "rented",
      condition: "used",
      rentCount: 8,
      maxRentCount: 10,
      damageHistory: [
        {
          id: "d1",
          date: "2024-11-15",
          description: "Rách nhỏ ở tay áo",
          repairCost: 200000,
          status: "repaired",
        },
      ],
      createdAt: "2024-02-10",
      updatedAt: "2024-11-20",
    },
    {
      id: "3",
      name: "Váy Mermaid Sang Trọng",
      category: "white-dress",
      images: ["/images/wedding-dress-3.png"],
      description: "Váy cưới dáng mermaid ôm sát, tôn dáng",
      material: "Satin, ren Pháp",
      sizes: ["S", "M", "L"],
      price: 3200000,
      status: "damaged",
      condition: "minor-damage",
      rentCount: 9,
      maxRentCount: 10,
      damageHistory: [
        {
          id: "d2",
          date: "2024-12-01",
          description: "Rách lớn ở phần đuôi váy",
          repairCost: 800000,
          status: "pending",
        },
      ],
      createdAt: "2024-01-20",
      updatedAt: "2024-12-01",
    },
  ];

  for (const dress of dresses) {
    await setDoc(doc(db, "dresses", dress.id), dress);
  }

  // Combo Offers
  const comboOffers: ComboOffer[] = [
    {
      id: "1",
      name: "Combo Cô Dâu Hoàn Hảo",
      description: "Váy cưới + Phụ kiện + Trang điểm",
      dressIds: ["1"],
      originalPrice: 4500000,
      discountPrice: 3200000,
      accessories: ["Voan cưới", "Giày cưới", "Trang sức", "Hoa cưới"],
      validFrom: "2024-01-01",
      validTo: "2024-12-31",
      isActive: true,
    },
    {
      id: "2",
      name: "Combo Cặp Đôi",
      description: "Váy cưới + Suit chú rể + Phụ kiện",
      dressIds: ["1", "4"],
      originalPrice: 5000000,
      discountPrice: 3800000,
      accessories: ["Cà vạt", "Giày tây", "Voan cưới", "Hoa cài áo"],
      validFrom: "2024-01-01",
      validTo: "2024-12-31",
      isActive: true,
    },
  ];
  for (const combo of comboOffers) {
    await setDoc(doc(db, "comboOffers", combo.id), combo);
  }

  // Users (admin + 1 khách)
  const users = [
    {
      id: "trandaidung44@gmail.com",
      name: "Admin",
      email: "trandaidung44@gmail.com",
      phone: "0123456789",
      role: "admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: "khachhang1@gmail.com",
      name: "Nguyễn Văn A",
      email: "khachhang1@gmail.com",
      phone: "0987654321",
      role: "customer",
      createdAt: new Date().toISOString(),
    },
  ];
  for (const user of users) {
    await setDoc(doc(db, "users", user.id), user);
  }

  // Orders (mẫu)
  const orders: RentalOrder[] = [
    {
      id: "ORDER-1",
      customerId: "khachhang1@gmail.com",
      customer: {
        id: "khachhang1@gmail.com",
        name: "Nguyễn Văn A",
        phone: "0987654321",
        email: "khachhang1@gmail.com",
        cccd: "123456789",
        address: "Hà Nội",
        totalOrders: 1,
        totalSpent: 2500000,
        vipLevel: "normal",
        createdAt: new Date().toISOString(),
      },
      dresses: [dresses[0]],
      selectedSizes: { "1": "M" },
      startDate: "2024-12-10",
      endDate: "2024-12-12",
      deposit: 750000,
      totalPrice: 2500000,
      remainingAmount: 1750000,
      compensationFee: 0,
      status: "deposited",
      notes: "",
      damageNotes: "",
      createdAt: new Date().toISOString(),
      paymentMethod: "bank-transfer",
    },
  ];
  for (const order of orders) {
    await setDoc(doc(db, "orders", order.id), order);
  }

  // Services
  const services = [
    {
      name: "Thuê Váy Cưới",
      description:
        "Hơn 500 mẫu váy cưới từ truyền thống đến hiện đại, phù hợp với mọi phong cách và ngân sách.",
      icon: "Heart",
    },
    {
      name: "Tư Vấn Chuyên Nghiệp",
      description:
        "Đội ngũ stylist giàu kinh nghiệm sẽ tư vấn và hỗ trợ bạn chọn được bộ váy hoàn hảo nhất.",
      icon: "Users",
    },
    {
      name: "Phụ Kiện Đầy Đủ",
      description:
        "Cung cấp đầy đủ phụ kiện: voan, giày, trang sức, hoa cưới để hoàn thiện vẻ đẹp của bạn.",
      icon: "Sparkles",
    },
  ];
  for (const service of services) {
    await addDoc(collection(db, "services"), service);
  }

  // Stats
  const stats = [
    { type: "Khách hàng hài lòng", value: "2000+" },
    { type: "Cặp đôi đã phục vụ", value: "1500+" },
    { type: "Năm kinh nghiệm", value: "10+" },
    { type: "Bộ sưu tập váy", value: "500+" },
  ];
  for (const stat of stats) {
    await addDoc(collection(db, "stats"), stat);
  }

  console.log("Seed dữ liệu thành công!");
}

seed().catch(console.error);

// Thêm đoạn này vào cuối file để tạo lại user admin bằng Firebase Admin SDK
// Chạy script này bằng Node.js (node lib/seed.ts) khi cần tạo lại tài khoản admin

// Chỉ chạy đoạn này nếu bạn có Firebase Admin SDK và file serviceAccountKey.json
// Nếu không, hãy tạo user thủ công trên Firebase Console

// Uncomment đoạn dưới nếu bạn muốn tự động tạo user admin bằng code:
/*
import admin from 'firebase-admin';
import serviceAccount from './serviceAccountKey.json';

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

async function createAdminUser() {
  try {
    const user = await admin.auth().createUser({
      email: 'trandaidung44@gmail.com',
      password: 'Dai12123333',
      emailVerified: true,
      displayName: 'Admin',
    });
    console.log('Admin user created:', user.uid);
    // Gán custom claim nếu muốn
    await admin.auth().setCustomUserClaims(user.uid, { role: 'admin' });
  } catch (error) {
    console.error('Error creating admin user:', error);
  }
}

createAdminUser();
*/
