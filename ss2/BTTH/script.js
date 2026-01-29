let UserName = prompt(`Nhập tên người dùng`);
let Role = prompt(`Nhập vai trò người dùng `).toLowerCase();
let Money = Number(prompt(`Nhập số dư người dùng`));
let Status = prompt(`Nhập "true" nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa`);
let Late = prompt(`Số ngày quá hạn trả sách`);
if(Status === "true"){
    Status = 1;
}else{
    Status = 0;
}
if(Status == 1){
    switch (Role) {
        case "admin":
            console.log("Chào Admin, bạn có toàn quyền hệ thống");
            break;
        case "student":
            console.log("Chào sinh viên, bạn có thể mượn sách");
            break;
        case "guest":
            console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
            break;
        default:
            console.log("Lỗi: Vai trò không hợp lệ!");
            break;
    }
}
if(Role == "admin"){
    console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
}
else if (UserName !== "" && Role == "student" && Money > 0 && Status == 1){
    console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
}else{
    console.log("YÊU CẦU BỊ TỪ CHỐI");
}
let Fee = Number;
if (Late <= 0){
    console.log("Cảm ơn bạn đã trả đúng hạn");
}
else if(Late >= 1 && Late <= 5){
    console.log(`Phạt ${Late * 5000}đ`);
    Fee = Late * 5000;
}
else if(Late >= 6 && Late <= 10){
    console.log(`Phạt ${Late * 10000}đ`);
    Fee = Late * 10000;
}
else if(Late >= 10){
    console.log("Phạt 200.000đ");
    alert("TÀI KHOẢN BỊ KHÓA");
    Status = 0;
    Fee = 200000;
}

console.log("--- HỆ THỐNG MƯỢN TRẢ ---");
console.log("Quyền hạn: Chào " + Role + ", bạn có thể mượn sách");
if(Status == 1 || Role == "admin"){
    console.log("Kết quả mượn: ĐƯỢC PHÉP MƯỢN SÁCH");
}else{
    console.log("Kết quả mượn: KHÔNG ĐƯỢC PHÉP MƯỢN SÁCH");
}
if(Late >= 1){
    console.log("Tình trạng trả sách: Quá hạn " + Late + " ngày");
    console.log("Tiền phạt:" + Fee + " VNĐ");
}else{
    console.log("Tình trạng trả sách: Đã trả đúng hạn");
}




