

const input = prompt("Nhập số lượng sách trong thư viện:");
const count = parseInt(input, 10);

if (isNaN(count) || count < 0) {
	alert("Số lượng không hợp lệ.");
} else {
	let message;
	if (count < 10) {
		message = "Thư viện có ít sách";
	} else if (count <= 20) {
		message = "Thư viện có số lượng sách vừa đủ";
	} else {
		message = "Thư viện có nhiều sách";
	}

	alert("Số lượng sách: " + count + "\n" + message);
	console.log("Số lượng sách:", count, "-", message);
}


