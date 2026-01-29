const userName = prompt("Nhập tên người dùng:");
const roleInput = prompt("Nhập vai trò (admin, student, guest):");
const balanceInput = prompt("Nhập số dư tài khoản thẻ:");
const cardStatusInput = prompt("Trạng thái thẻ (true nếu hoạt động):");
const overdayInput = prompt("Nhập số ngày quá hạn trả sách:");

// Chuẩn hóa dữ liệu
const role = roleInput.trim().toLowerCase();
const balance = parseInt(balanceInput, 10) || 0;
const cardStatus = cardStatusInput.trim().toLowerCase() === "true";
const overday = parseInt(overdayInput, 10) || 0;

// 1. Kiểm tra quyền truy cập theo vai trò
let roleMessage;
if (role === "admin") {
  roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
} else if (role === "student") {
  roleMessage = "Chào sinh viên, bạn có thể mượn sách";
} else if (role === "guest") {
  roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
} else {
  roleMessage = "Lỗi: Vai trò không hợp lệ!";
}

// 2. Kiểm tra điều kiện mượn sách
let canBorrow = false;
let borrowMessage = "";

if (!userName) {
  borrowMessage = "YÊU CẦU BỊ TỪ CHỐI: Tên người dùng không được để trống";
} else if (role !== "student" && role !== "admin") {
  borrowMessage = "YÊU CẦU BỊ TỪ CHỐI: Vai trò phải là 'student' hoặc 'admin'";
} else if (balance <= 0 || !cardStatus) {
  borrowMessage = "YÊU CẦU BỊ TỪ CHỐI: Số dư tài khoản phải > 0 và thẻ thư viện phải hoạt động";
} else {
  canBorrow = true;
  borrowMessage = "ĐƯỢC PHÉP MƯỢN SÁCH";
}

// 3. Tính phí phạt trả muộn
let fineAmount = 0;
let returnMessage = "";
let warning = "";

if (overday <= 0) {
  returnMessage = "Cảm ơn bạn đã trả đúng hạn";
} else if (overday >= 1 && overday <= 5) {
  fineAmount = overday * 5000;
  returnMessage = `Quá hạn ${overday} ngày`;
} else if (overday >= 6 && overday <= 10) {
  fineAmount = overday * 10000;
  returnMessage = `Quá hạn ${overday} ngày`;
} else {
  fineAmount = 200000;
  returnMessage = `Quá hạn ${overday} ngày`;
  warning = "\n⚠️  CẢNH BÁO: TÀI KHOẢN BỊ KHÓA";
}

// 4. In kết quả ra console sử dụng template string
const displayName = userName ? userName.toUpperCase() : "N/A";
console.log(`
--- HỆ THỐNG MƯỢN TRẢ ---
Người dùng: ${displayName}
Quyền hạn: ${roleMessage}
Kết quả mượn: ${borrowMessage}
Tình trạng trả sách: ${returnMessage}
Tiền phạt: ${fineAmount} VNĐ${warning}
`);

// 5. Hiển thị alert để người dùng nhìn thấy
alert(
  `--- HỆ THỐNG MƯỢN TRẢ ---
Người dùng: ${displayName}
Quyền hạn: ${roleMessage}
Kết quả mượn: ${borrowMessage}
Tình trạng trả sách: ${returnMessage}
Tiền phạt: ${fineAmount} VNĐ${warning}`
);
