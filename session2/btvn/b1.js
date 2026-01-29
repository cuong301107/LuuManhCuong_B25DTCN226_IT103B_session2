let bookName = prompt("nhập tên sách: ");
let authorName = prompt("nhập tên tác giả: ");
let year = prompt(" nhập năm xuất bản: ");

let bookOld = 2026 - year;
if (bookOld < 1) {
  document.writeln(`${bookName} là sách mới `);
} else if (bookOld < 5) {
  document.writeln(`${bookName} cũng khá mới `);
} else {
  document.writeln("sách cũ vcl");
}
