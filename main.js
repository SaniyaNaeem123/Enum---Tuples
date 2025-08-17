// ✅ Enum
var Days;
(function (Days) {
    Days["Monday"] = "sunny weather";
    Days["Tuesday"] = "hot weather";
    Days["Wednesday"] = "dry weather";
})(Days || (Days = {}));
// Access Enum values
console.log(Days.Monday); // sunny weather
console.log(Days.Tuesday); // hot weather
console.log(Days.Wednesday); // dry weather
// ✅ any vs unknown
var val;
val = 5;
val = "abc";
val = true;
val = undefined;
var val2;
val2 = 5;
val2 = "num";
val2 = true;
val2 = undefined;
val2 = null;
val2 = true;
// ✅ Type casting
var val3 = val; // Allowed because `val` is any
var val4 = val2; // Already unknown, fine
// ✅ Function with `never` return type
function abc() {
    while (true) {
        // Infinite loop, so never returns
    }
    // return 0; ❌ unreachable, would cause error
}
// ✅ Type casting with unknown
var data;
var isBool = data;
// ✅ Tuples
var trafficlight = ["green", "red", "yellow"];
var tuples = ["abc", true, 1];
// tuples.push("extra"); ✅ Allowed in JS, but TypeScript may warn
// ✅ Function with optional parameter
function greet(sania) {
    console.log("hello ".concat(sania));
}
greet(); // hello undefined
greet("Saniya"); // hello Saniya
// ✅ Function with rest parameters
function greetTeachers(name) {
    var teacherNames = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        teacherNames[_i - 1] = arguments[_i];
    }
    console.log("Hello ".concat(name, ", your teachers are: ").concat(teacherNames.join(", ")));
}
greetTeachers("Okasha", "Ubaid", "Naeem");
function hello(message) {
    return message;
}
console.log(hello("Ubaid")); // "Ubaid"
console.log(hello(123)); // 123
