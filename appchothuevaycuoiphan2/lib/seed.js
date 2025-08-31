"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var utils_1 = require("./utils");
var firestore_1 = require("firebase/firestore");
function seed() {
    return __awaiter(this, void 0, void 0, function () {
        var dresses, _i, dresses_1, dress, comboOffers, _a, comboOffers_1, combo, users, _b, users_1, user, orders, _c, orders_1, order, services, _d, services_1, service, stats, _e, stats_1, stat;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    dresses = [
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
                    _i = 0, dresses_1 = dresses;
                    _f.label = 1;
                case 1:
                    if (!(_i < dresses_1.length)) return [3 /*break*/, 4];
                    dress = dresses_1[_i];
                    return [4 /*yield*/, (0, firestore_1.setDoc)((0, firestore_1.doc)(utils_1.db, "dresses", dress.id), dress)];
                case 2:
                    _f.sent();
                    _f.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4:
                    comboOffers = [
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
                    _a = 0, comboOffers_1 = comboOffers;
                    _f.label = 5;
                case 5:
                    if (!(_a < comboOffers_1.length)) return [3 /*break*/, 8];
                    combo = comboOffers_1[_a];
                    return [4 /*yield*/, (0, firestore_1.setDoc)((0, firestore_1.doc)(utils_1.db, "comboOffers", combo.id), combo)];
                case 6:
                    _f.sent();
                    _f.label = 7;
                case 7:
                    _a++;
                    return [3 /*break*/, 5];
                case 8:
                    users = [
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
                    _b = 0, users_1 = users;
                    _f.label = 9;
                case 9:
                    if (!(_b < users_1.length)) return [3 /*break*/, 12];
                    user = users_1[_b];
                    return [4 /*yield*/, (0, firestore_1.setDoc)((0, firestore_1.doc)(utils_1.db, "users", user.id), user)];
                case 10:
                    _f.sent();
                    _f.label = 11;
                case 11:
                    _b++;
                    return [3 /*break*/, 9];
                case 12:
                    orders = [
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
                    _c = 0, orders_1 = orders;
                    _f.label = 13;
                case 13:
                    if (!(_c < orders_1.length)) return [3 /*break*/, 16];
                    order = orders_1[_c];
                    return [4 /*yield*/, (0, firestore_1.setDoc)((0, firestore_1.doc)(utils_1.db, "orders", order.id), order)];
                case 14:
                    _f.sent();
                    _f.label = 15;
                case 15:
                    _c++;
                    return [3 /*break*/, 13];
                case 16:
                    services = [
                        {
                            name: "Thuê Váy Cưới",
                            description: "Hơn 500 mẫu váy cưới từ truyền thống đến hiện đại, phù hợp với mọi phong cách và ngân sách.",
                            icon: "Heart",
                        },
                        {
                            name: "Tư Vấn Chuyên Nghiệp",
                            description: "Đội ngũ stylist giàu kinh nghiệm sẽ tư vấn và hỗ trợ bạn chọn được bộ váy hoàn hảo nhất.",
                            icon: "Users",
                        },
                        {
                            name: "Phụ Kiện Đầy Đủ",
                            description: "Cung cấp đầy đủ phụ kiện: voan, giày, trang sức, hoa cưới để hoàn thiện vẻ đẹp của bạn.",
                            icon: "Sparkles",
                        },
                    ];
                    _d = 0, services_1 = services;
                    _f.label = 17;
                case 17:
                    if (!(_d < services_1.length)) return [3 /*break*/, 20];
                    service = services_1[_d];
                    return [4 /*yield*/, (0, firestore_1.addDoc)((0, firestore_1.collection)(utils_1.db, "services"), service)];
                case 18:
                    _f.sent();
                    _f.label = 19;
                case 19:
                    _d++;
                    return [3 /*break*/, 17];
                case 20:
                    stats = [
                        { type: "Khách hàng hài lòng", value: "2000+" },
                        { type: "Cặp đôi đã phục vụ", value: "1500+" },
                        { type: "Năm kinh nghiệm", value: "10+" },
                        { type: "Bộ sưu tập váy", value: "500+" },
                    ];
                    _e = 0, stats_1 = stats;
                    _f.label = 21;
                case 21:
                    if (!(_e < stats_1.length)) return [3 /*break*/, 24];
                    stat = stats_1[_e];
                    return [4 /*yield*/, (0, firestore_1.addDoc)((0, firestore_1.collection)(utils_1.db, "stats"), stat)];
                case 22:
                    _f.sent();
                    _f.label = 23;
                case 23:
                    _e++;
                    return [3 /*break*/, 21];
                case 24:
                    console.log("Seed dữ liệu thành công!");
                    return [2 /*return*/];
            }
        });
    });
}
seed().catch(console.error);
