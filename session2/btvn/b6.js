let bookName = prompt(" nhập tên sách:");
let name = prompt(" nhập tên của bạn ");
let bookType = prompt("tình trạng sách ( có sẵn , đã mượn ");
let dayBorrow = prompt("số ngày mượn sách: ");
let checkLibraryCard = prompt("bạn có thẻ thư viện hay không? (y/n)");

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

checkLibraryCard = Boolean(checkLibraryCard);
switch (checkLibraryCard) {
  case "y":
    checkLibraryCard = true;
    break;
  case "n":
    checkLibraryCard = false;
    break;
  default:
    break;
}

if (checkLibraryCard === true && bookType === true) {
  console.log("Chúc mừng, bạn có thể mượn sách này");
} else if (bookType === false && dayBorrow < 30 && checkLibraryCard === true) {
  console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
} else if (bookType === false && dayBorrow < 30 && checkLibraryCard === false) {
  console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
} else {
  console.log("không hợp lệ ");
}
