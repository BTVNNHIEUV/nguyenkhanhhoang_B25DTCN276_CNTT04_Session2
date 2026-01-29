let isActive = "true";

let isActive2= true;

console.log(typeof isActive);
console.log(typeof isActive2);

let check = 5 == "5";
let check2 = 5 === "5";
let check3 = 4 != 5;

console.log(check);
console.log(check2);
console.log(check3);


// if else
// let name = 20;
// if (name > 25){
//     console.log("tôi đủ tuổi đi làm");
// }else if (age <45){
//     console.log("Tôi đủ tuổi đi tù"); 
// }else{
//     console.log("Tôi bị non");
// }

// Toán tử 3 ngôi

let city = (age > 25) ? "Hà nội" : "Hà nam";

let city2 = 
    age > 25
        ? console.log("Tôi chưa đủ tuổi đi tù");
        : console.log("Tôi đủ tuổi đi tù");
        
// Toán tử logic
let diem = 9;
let tuoi = 20;

if (diem > 9 && tuoi > 18){
    console.log("Đỗ đại học rồi");
}else{
    console.log("Đã trượt đại học");
    
}

if (diem > 9 || tuoi > 18){
    console.log("Đỗ đại học rồi");
}else{
    console.log("Đã trượt đại học");
}

let day = 10;

switch (day) {
    case 1:
        console.log("Hôm nay là ngày 1");
        break;
    case 2:
        console.log("Hôm nay là ngày 2");
        break;
    default:
        break;
}

// falsy

let checked = null;
if (checked){
    console.log("Trả về khi giá trị true");
}else{
    console.log("Trả về khi giá trị false");
}