function testVariables(param)
{
    if(param === true)
    {
        var var1 = 1;
        let var2 = 2;
        const var3 = 3;
    }
    show(var1);
    console.log(var1);
    //console.log(var2);   //error: var2 is not initialized in this scope
}


const testVariables2 = (param) =>
{
    console.log(var1);

    if(param === true)
    {
        var var1 = 1;
        let var2 = 2;
    }

    console.log(var1);
    console.log(var2);
};


//Call functions

//testVariables(true);
//testVariables2(true);