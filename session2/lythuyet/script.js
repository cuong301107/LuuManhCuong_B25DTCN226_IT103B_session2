// toán tử so sánh:
// so sánh các igas trị với nhau, trả về kết quả boolean

let isActive = "true"; //string

let isActive_v2 = true; //boolean

console.log(typeof isActive);
console.log(typeof isActive_v2);

let check = 5 == "5";
let check_v2 = 5 === "5";
let check_v3 = 5 != 4;

console.log(check);
console.log(check_v2);
console.log(check_v3);

// Câu điều kiện if else
let age = 20;
if (age < 25) {
  console.log("Tôi chưa đủ tuổi đi tù");
} else if (age < 45) {
  console.log("Tôi đủ tuổi lấy vợ");
} else {
  console.log("Tôi thích");
}

// Toán tử ba ngôi

let city = age > 25 ? "Hà Nội" : "Hà Nam";

// Toán tử logic
let diem = 9;
let tuoi = 20;

if (diem > 9 && tuoi > 18 && true) {
  console.log("Đỗ đại học rồi");
} else {
  console.log("Đã trượt đại học");
}

if (diem > 9 || tuoi > 18) {
  console.log("Đỗ đại học rồi");
} else {
  console.log("Đã trượt đại học");
}

let day = 10;

switch (day) {
  case "10":
    console.log("Hôm nay là ngày 1");
    break;
  case "Hello":
    console.log("Hôm nay là ngày 2");
    break;
  default:
    console.log("Hôm nay là thứ 7");
    break;
}

// Falsy
// null, 0 , "" , unde, false, NaN
let checked = true;
if (checked) {
  console.log("Trả về khi giá trị là true");
} else {
  console.log("Trả về khi giá trị là false");
}
