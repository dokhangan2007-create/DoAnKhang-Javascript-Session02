const bookName = prompt("Nhập tên sách:");
const borrower = prompt("Nhập tên người mượn:");
const ratingInput = prompt("Nhập mức độ yêu thích (1-5):");

const rating = parseInt(ratingInput, 10);
if (isNaN(rating) || rating < 1 || rating > 5) {
  alert("Mức độ không hợp lệ. Vui lòng nhập số từ 1 đến 5.");
} else {
  let message;
  if (rating === 5 || rating === 4) {
    message = "Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!";
  } else if (rating === 3) {
    message = "Sách này khá ổn, có thể mượn";
  } else {
    message = "Sách này bạn có thể cân nhắc mượn lại sau";
  }

  const info =
    "Thông tin mượn:\n" +
    "Tên sách: " + (bookName || "N/A") + "\n" +
    "Người mượn: " + (borrower || "N/A") + "\n" +
    "Mức độ yêu thích: " + rating + "\n\n" +
    message;

  alert(info);
  console.log(info);
}
