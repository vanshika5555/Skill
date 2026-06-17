
var a;
var a=12;

let a;
let a=12;

const a=12;

a=12;//never

//declarations and initializations are different things.

var a;//declaration
a=12;//initialization
var a=12;//declaration and initialization

//intialization happens first value not just the value assign but the first valsue assign.


var a=10;
var a=12;
//we can do this in var but not in let and const because they are block scoped and we cannot redeclare them in the same scope.
//var is function scoped and let and const are block scoped.

//exmaple 
function test(){
    if(true){
        var a=10
        console.log(a);//10
    }
    console.log(a);//10
}
test();

function test(){
    if(true){
        let a=10
        console.log(a);//10
    }
    console.log(a);//ReferenceError: a is not defined
}
test();

function test(){
    if(true){
        const a=10
        console.log(a);//10
    }
    console.log(a);//ReferenceError: a is not defined
}
test();

//so we can that the var is the functional scope so we can use it outside the if else block also which is not done in any language so this is also a drwaback of the var


// scope (global scope, function scope, block scope)

//35min. sheryians coding 

{
    var b=10;
}

//var did not respect block scope, so we can access b outside the block also which is not done in any language so this is also a drwaback of the var

//global scope
var a=10;
function test(){
    console.log(a);//10
}
test();

//function scope
function test(){
    let a=10;
    console.log(a);//10
}
test();
console.log(a);//ReferenceError: a is not defined

//block scope
if(true){
    const a=10;
    console.log(a);//10
}
console.log(a);//ReferenceError: a is not defined   

function test(){
    if(true){
        var a=10;
        console.log(a);//10
    }
    console.log(a);//10
}
test();



var a //declaration
var a=12 //declaration and initialization
a=13//reassignment
var a=14//redeclaration and reassignment

// Temporal Dead Zone (TDZ) is the time between the start of the block and the point where the variable is declared. During this time, the variable is in a "dead" state and cannot be accessed. This applies to let and const, but not to var.
