const bookTitle = prompt("Nhập tên sách:");
const borrowerName = prompt("Nhập tên người mượn:");
const bookStatus = prompt("Nhập tình trạng sách ('có sẵn', 'đã mượn', hoặc 'không có sẵn'):");
const daysInput = prompt("Nhập số ngày mượn:");
const libraryCardInput = prompt("Bạn có thẻ thư viện? ('có' hoặc 'không'):");

const days = parseInt(daysInput, 10);
const hasCard = libraryCardInput.trim().toLowerCase() === "có";
const status = bookStatus.trim().toLowerCase();

if (!bookTitle || !borrowerName || !bookStatus || isNaN(days) || days < 0) {
  alert("Thông tin không hợp lệ, vui lòng nhập lại");
} else {
  let message;

  if (status === "có sẵn") {
    if (hasCard) {
      message = "Chúc mừng, bạn có thể mượn sách này";
    } else {
      message = "Bạn không thể mượn sách nếu không có thẻ thư viện";
    }
  } else if (status === "đã mượn") {
    if (days < 30) {
      if (hasCard) {
        message = "Sách đang được mượn, vui lòng đợi đến khi trả lại";
      } else {
        message = "Bạn không thể mượn sách nếu không có thẻ thư viện";
      }
    } else {
      message = "Sách này đã mượn lâu, bạn có thể liên hệ thư viện để được hỗ trợ";
    }
  } else if (status === "không có sẵn") {
    message = "Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau";
  } else {
    message = "Thông tin không hợp lệ, vui lòng nhập lại";
  }

  const info =
    "Thông tin mượn sách:\n" +
    "Tên sách: " + (bookTitle || "N/A") + "\n" +
    "Người mượn: " + (borrowerName || "N/A") + "\n" +
    "Tình trạng: " + bookStatus + "\n" +
    "Số ngày mượn: " + days + "\n" +
    "Có thẻ thư viện: " + (hasCard ? "Có" : "Không") + "\n\n" +
    message;

  alert(info);
  console.log(info);
}
