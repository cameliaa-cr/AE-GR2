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