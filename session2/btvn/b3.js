let bookName = prompt("Nhập tên sách:");
let category = prompt(
  "Nhập thể loại sách (Khoa học, Lịch sử, Văn học, Truyện):",
);
let status = prompt("Nhập tình trạng sách (có sẵn / đã mượn):");
category = category.trim().toLowerCase();
status = status.trim().toLowerCase();
if (category === "khoa học" || category === "lịch sử") {
  if (status === "có sẵn") {
    console.log("Sách này có sẵn trong thư viện");
  } else {
    console.log("Sách đã được mượn");
  }
} else if (category === "văn học" || category === "truyện") {
  console.log("Sách này có thể đọc giải trí");
} else {
  console.log("Thể loại sách không được hỗ trợ");
}
