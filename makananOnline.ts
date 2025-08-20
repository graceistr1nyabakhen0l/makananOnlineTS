interface Order {
    id: number;
    customer: string;
    menu: string;
    qty: number;
    price: number;
}

const orders: Order[] = [
    { id: 1, customer: "Andi", menu: "Nasi Goreng", qty: 2, price: 20000 },
    { id: 2, customer: "Budi", menu: "Mie Ayama", qty: 1, price: 15000 },
    { id: 3, customer: "Citra", menu: "Es Teh", qty: 3, price: 5000 },
    { id: 4, customer: "Andi", menu: "Es Jeruk", qty: 1, price: 8000 },
];

// 1. Hitung total harga untuk setiap pesanan (qty*price) 

const totals = orders.map(order => {
    console.log(`Pesanan ${order.menu} oleh ${order.customer}, Rp${order.qty * order.price}`);
});

// 2. Buat array baru yang hanya berisi nama pelanggan (customer) dan total harga pesanannta

const customerTotals: { customer: string, total: number }[] = [];

orders.forEach(order => {
    customerTotals.push({
        customer: order.customer,
        total: order.qty * order.price
    });

});

customerTotals.map((c) => {
    console.log(`Nama customer ${c.customer} Total pesanan: ${c.total}`);
})




// 3. Tampilkan daftar pesanan yang memiliki qty lebih dari 1

const moreThanOne = orders.filter(order => order.qty > 1);

console.log(`lebih banyak dari 1`)
moreThanOne.map((m)=> {
    console.log(`${m.id} ${m.customer} ${m.menu} ${m.qty} ${m.price}`);
})