/*
/=============================
/   Optional Parameter (' ? ')
/=============================
*/ 
function getValue(name?: string) {
    console.log(`hello: ${name}`);
}

// getValue();
// getValue("Malen");

function testFunction(name: string, age?: number) {
    console.log(`Helo ${name}, age: ${age}`);
}

// testFunction('john')
// testFunction('weck', 20)

// ✅ Optional Parameter ត្រូវសរសេរនៅខាងចុងជានិច្ច។ 


/*
/=============================
/   Rest Parameter (' ... ')
/=============================
*/ 

function calculate(...number: number[]) {
    let total = 0;

    for (const num of number) {
        total += num
    }

    return `total: ${total}`;
}

// console.log(calculate(1,2));
// console.log(calculate(20,40,20,40));
 

function listName(...names: string[]) {
    console.log(names);
    
    for (const name of names) {
        console.log(`listName: ${name}`);
    }
}
// console.log(listName('nana', 'lina', 'sreyna', 'sona'));

// ✅ Rest Parameter ត្រូវនៅចុងក្រោយបំផុត
/*
    function demo(name:string,...scores:number[]) {

    }

*/


/*
/=============================
/  Arrow Function (' => ')
/=============================
*/ 

const add = ():string => {
    return "Hello";
}

// console.log(add());

/*
/=============================
/  Function Overloading ('  ')
/=============================
*/ 

// Overload Signatures
function someting(a:number,b:number):number;

function someting(a:string,b:string):string;

// Implementation Signature
function someting(a: any, b: any): any {
  return a + b;
}


// console.log(someting(10,20));
// console.log(someting("Hello ","TypeScript"));