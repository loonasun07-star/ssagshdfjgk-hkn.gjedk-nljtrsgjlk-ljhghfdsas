
let odam = {
    ism: ['Otash', 'Jovo', 'Said', 'Azim']
};
console.log(odam.ism);
alert("Boshlanishida Arrayning uzunligi: " + odam.ism.length);
let ochirishgaRuxsat = confirm("Sizning arrayingizdan ma'lumotlarni olib tashlamoqchimiz");
if (ochirishgaRuxsat) {
    odam.ism.pop();
} else {
    console.log("O'chirish rad etildi.");
}
alert("Arrayning uzunligi: " + odam.ism.length);
console.log(odam.ism);