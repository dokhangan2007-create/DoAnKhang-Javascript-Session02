
const title = prompt("Nhập tên sách:");
const author = prompt("Nhập tên tác giả:");
const yearInput = prompt("Nhập năm xuất bản (ví dụ: 2023):");

const year = Number(yearInput);
if (!Number.isInteger(year) || year <= 0) {
  alert("Năm xuất bản không hợp lệ.");
} else {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;

  let message;
  if (age === 0) {
    message = "Đây là sách mới!";
  } else if (age <= 5) {
    message = "Sách khá mới.";
  } else {
    message = "Sách đã cũ.";
  }

  const info =
    "Thông tin sách:\n" +
    "Tên: " + (title || "N/A") + "\n" +
    "Tác giả: " + (author || "N/A") + "\n" +
    "Năm: " + year + "\n\n" +
    message;

  alert(info);
  console.log(info);
}
