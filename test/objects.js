const obj = 
{
    name: "Cami",
    greet: function()
    {
        console.log("Hello, " + this.name);
        //console.log(`Hello, ${this.name}`);
    }
}

obj.greet();

console.log(obj.name);

obj.name = "Camiii";
console.log(obj.name);

delete obj.name;
console.log(obj.name);


//--------------------------------------------------//

const product = 
{
    price: 30
}

const product_child = 
{
    ...product,
    name: "juice",
    brand: "fanta",
    price: 35
}

console.log(product);
console.log(product_child);