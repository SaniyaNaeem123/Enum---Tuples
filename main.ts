// ✅ Enum
enum Days {
    Monday = "sunny weather",
    Tuesday = "hot weather",
    Wednesday = "dry weather", // Capitalized to match convention
}

// Access Enum values
console.log(Days.Monday);     // sunny weather
console.log(Days.Tuesday);    // hot weather
console.log(Days.Wednesday);  // dry weather

// ✅ any vs unknown
let val: any;
val = 5;
val = "abc";
val = true;
val = undefined;

let val2: unknown;
val2 = 5;
val2 = "num";
val2 = true;
val2 = undefined;
val2 = null;
val2 = true;

// ✅ Type casting
let val3: string = val; // Allowed because `val` is any
let val4: unknown = val2; // Already unknown, fine

// ✅ Function with `never` return type
function abc(): never {
    while (true) {
        // Infinite loop, so never returns
    }
    // return 0; ❌ unreachable, would cause error
}
// abc(); // don't run or it will loop forever

// ✅ Type Alias (invalid case)
// ❌ This is invalid: type abc = string & number
// Explanation: `string & number` is an impossible type (a value can't be both)

// ✅ Correct usage:
type StringOrNumber = string | number; // use union for flexibility

// ✅ Type casting with unknown
let data: unknown;
let isBool: boolean = data as boolean;

// ✅ Tuples
let trafficlight: string[] = ["green", "red", "yellow"];
let tuples: [string, boolean, number] = ["abc", true, 1];
// tuples.push("extra"); ✅ Allowed in JS, but TypeScript may warn

// ✅ Function with optional parameter
function greet(sania?: string) {
    console.log(`hello ${sania}`);
}
greet();           // hello undefined
greet("Saniya");   // hello Saniya

// ✅ Function with rest parameters
function greetTeachers(name: string, ...teacherNames: string[]) {
    console.log(`Hello ${name}, your teachers are: ${teacherNames.join(", ")}`);
}
greetTeachers("Okasha", "Ubaid", "Naeem");

// ✅ Function Overloading
function hello(message: string): string;
function hello(message: number): number;
function hello(message: any): any {
    return message;
}

console.log(hello("Ubaid"));  // "Ubaid"
console.log(hello(123));      // 123
