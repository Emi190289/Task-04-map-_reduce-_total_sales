let sales = [
 {product_id: "A", amount: 1000, date: "2025-10-26"},
{product_id: "B", amount: 150, date: "2025-10-26"},
{product_id: "C", amount: 50, date: "2025-10-27"}
]


let amountt = sales.map((sale)=>{
    return sale.amount;
})
console.log(amountt);

let totall = amountt.reduce((total,currentval)=>{
    return total + currentval
    
})
console.log("The Total sale for this month is ",+totall)

