let bookName = prompt("Nhập tên sách");
let category = prompt("Nhập thể loại sách");
let status = prompt('Nhập "true" nếu sách còn sẵn, nhập khác nếu đã mượn');

if (category === "Khoa học" || category === "Lịch sử") {
    if (status === "true") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }
} else if (category === "Văn học" || category === "Truyện") {
    console.log("Sách này có thể đọc giải trí");
}
