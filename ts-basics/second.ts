var a :number ; // Explicit Way
a = 10;
var x = "AMit";
var y = true;
var z :string;
var tt:boolean ;
var h1:bigint;
h1 =543543534645645654645756756756856n;
var h2:Symbol = Symbol(1000);
var h4:null;
var h5:undefined;
//a = "Amit";
var b = 20; // Implicit way (Type Inference)
//b = true;
var d:any;
var c ;
c = 100;
c = "Amit";
console.log(c.toUpperCase());
c = true;

var e:unknown;
e = 1000;
e = "2000";
if(typeof e ==='string'){
console.log(e.toUpperCase());
}

