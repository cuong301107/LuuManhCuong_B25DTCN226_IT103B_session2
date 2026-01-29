let name = prompt(" nhập tên của bạn: ");
let role = prompt(" chức vụ của bạn là ( admin, student, guest):");
let balance = prompt(" số dư tài khoản của bạn là:  ");
let cardType = prompt(" trạng thái thẻ của bạn ( nhập rỗng nếu bị khóa)");
let overdueDay = prompt(" ngày quá hạn trả sách ");

checkName = Boolean(name);
cardType = Boolean(cardType);
overdueDay = Number(overdueDay);

switch (role) {
  case "admin":
    console.log("Chào Admin, bạn có toàn quyền hệ thống");
    break;
  case "student":
    console.log("Chào Student, bạn có thể mượn sách");
    break;
  case "guest":
    console.log("Chào Guest, bạn chỉ được xem");
    break;
  default:
    console.log("Lỗi: Vai trò không hợp lệ! ");
    break;
}
let tienphat;
if (overdueDay < 0) {
  tienphat = "0 - cảm ơn bạn đã trả đúng hạn ";
} else if (0 < overdueDay && overdueDay <= 5) {
  tienphat = overdueDay * 5000;
} else if (overdueDay > 5 && overdueDay < 10) {
  tienphat = 5 * 5000 + (overdueDay - 5) * 10000;
} else {
  tienphat = "200.000 + xóa tài khoản ";
}
let confirmm;
if (
  cardType === true &&
  checkName === true &&
  (role === "admin" || role === "student")
) {
  confirmm = " đuợc phép mượn sách ";
} else {
  confirmm = " yêu cầu bị từ chối do bạn chưa đủ trình mượn";
}

console.log(`
    ---------------- Hệ thống mượn trả ------------------
    người dùng: ${name}
    quyền hạn: ${role}
    kết quả mượn: ${confirmm}
    số dư tài khoản: ${balance}
    số ngày quá hạn:  ${overdueDay} 
    tiền phạt: ${tienphat}


    `);
