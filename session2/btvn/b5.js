let bookName = prompt(" nhập tên sách:");
let booktype = prompt(" trạng thái của sách ( có sẵn hoặc đã mượn ):");
let year = prompt(" nhập năm xuất bản: ");
bookType = Boolean(bookType);
switch (bookType) {
  case "có sẵn":
    bookType = true;
    break;
  case "đã mượn":
    bookType = false;
    break;
  default:
    break;
}

year = Number(year);
yearsOld = 2026 - year;
if ((booktype = true && yearsOld > 5)) {
  console.log(" Sách này mới và có sẵn để mượn");
} else if ((booktype = false && yearsOld > 10)) {
  console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau ");
} else if ((booktype = false && yearsOld < 10)) {
  console.log("Sách này đã mượn và khá cũ");
} else if ((booktype = true && yearsOld < 5)) {
  console.log("Sách này có sẵn nhưng đã lâu năm");
}
