// let year = Number(prompt("hãy nhập năm vào")); // 数字として受け取る

// if (year % 400 === 0) {
//     // ① 400で割り切れたら、文句なしで閏年！
//     alert(year + "là năm nhuận");
// } else if (year % 100 === 0) {
//     // ② 400では割れないけど100で割れるなら、閏年じゃない！
//     alert(year + "là năm không nhuận");
// } else if (year % 4 === 0) {
//     // ③ 100では割れないけど4で割れるなら、閏年！
//     alert(year + "là năm nhuận");
// } else {
//     // ④ それ以外は全部、閏年じゃない！
//     alert(year + "là năm không nhuận");
// }

let year = Number(prompt("hãy nhập năm vào"));

if(year % 400 === 0){
    alert(year + " là năm nhuận");
} else if(year % 100 === 0 ){
    alert(year + " không phải là năm nhuận");
} else if(year % 4 === 0){
    alert(year + " là năm nhuận");
} else {
    alert(year +" không phải là năm nhuận");
}
