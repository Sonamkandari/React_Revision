function AddWithTypeScript(a: number, b: number){
    return a+b;
}
const re=AddWithTypeScript(1,2);
console.log(re);

// creating an interface
interface MyCustomObj{
    a:number;
    b:number;
}

// creating an another function
function add2(obj:MyCustomObj){
    return obj.a + obj.b;
}

const r=add2({a:4,b:5});
console.log(r);