const title = prompt("Nhập tên sách:");
const status = prompt("Nhập trạng thái sách ('có sẵn' hoặc 'đã mượn'):");
const yearInput = prompt("Nhập năm xuất bản (ví dụ: 2020):");

const year = parseInt(yearInput, 10);
if (!status || isNaN(year) || year <= 0) {
  alert("Dữ liệu không hợp lệ. Vui lòng kiểm tra trạng thái và năm xuất bản.");
} else {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  const st = status.trim().toLowerCase();

  let message;
  if (st === "có sẵn" || st === "co san") {
    if (age <= 5) {
      message = "Sách này mới và có sẵn để mượn";
    } else {
      message = "Sách này có sẵn nhưng đã lâu năm";
    }
  } else if (st === "đã mượn" || st === "da muon") {
    if (age <= 10) {
      message = "Sách này đã mượn nhưng khá mới, có thể mượn lại sau";
    } else {
      message = "Sách này đã mượn và khá cũ";
    }
  } else {
    message = "Trạng thái không hợp lệ. Vui lòng nhập 'có sẵn' hoặc 'đã mượn'.";
  }

  const info =
    "Thông tin sách:\n" +
    "Tên: " + (title || "N/A") + "\n" +
    "Trạng thái: " + status + "\n" +
    "Năm: " + year + "\n\n" +
    message;

  alert(info);
  console.log(info);
}
