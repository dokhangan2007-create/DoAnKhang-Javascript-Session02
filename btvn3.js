const title = prompt("Nhập tên sách:");
const category = prompt("Nhập thể loại sách (ví dụ: Khoa học, Lịch sử, Văn học, Truyện):");
const status = prompt("Nhập tình trạng sách ('có sẵn' hoặc 'đã mượn'):");

if (!category) {
	alert("Bạn chưa nhập thể loại sách.");
} else if (!status) {
	alert("Bạn chưa nhập tình trạng sách.");
} else {
	const cat = category.trim();
	const st = status.trim().toLowerCase();

	if (cat === "Khoa học" || cat === "Lịch sử") {
		if (st === "có sẵn" || st === "co san") {
			alert("Sách này có sẵn trong thư viện.");
		} else {
			alert("Sách đã được mượn.");
		}
	} else if (cat === "Văn học" || cat === "Truyện") {
		alert("Sách này có thể đọc giải trí.");
	} else {
		alert("Thể loại không nằm trong các điều kiện. Thông tin sách:\n" +
			"Tên: " + (title || "N/A") + "\n" +
			"Thể loại: " + cat + "\n" +
			"Tình trạng: " + status);
	}
}

