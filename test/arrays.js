
//define
const array = [1,2,3,4,5];
console.log(array);

//add element
array.push(6);
console.log(array);

const last_element = array.push(7);
console.log(last_element);
console.log(array);

const array_sliced = array.slice(0,3);
console.log(array_sliced);

for (elem of array_sliced)
{
    console.log(elem);
}

for (let i=0 ; i<array.length; i++)
{
    console.log(i + "- " + array[i]);
}

for (i in array)
{
    console.log(i);
}

const display_foreach = array.forEach((elem, index) =>
{
    console.log(index + " : " + elem);
});

