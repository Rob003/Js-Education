// popoxakanner stexcelu tarberakner@
//1.let (let t = '',"",``)
//2.const (constant) -> hastatun e
//3.var

//const.log("sfuafgc") -> tpum e mer grac@
//= -> veragreln e

//popoxakanneri tiper@ (tesakner@)
//1. Number
//2. String -> text
//3. undefined -> chkoxmnoroshvac kam chhaytararvac
//4. Boolean -> true, false


//tvabanakan operatorner
// + gumarum
// - hanum
// / bajanum
// * bazmapatkum
// % veradardznum e bajanman ardyunqum stacvac mnacord@
// ++ arjeq@ 1-ov mecacnum e
// -- arjeq@ 1-ov nvazecnum e   
// == havasar e @st arjeki
// === havasar e @st arjeki ev tesaki
// ! Жхтум


//hamematutyan operatorner
// > mec e
// < poqr e
// >= mec e kam havasar
// <= poqr e kam havasar
// == havasar en miayn arjeknerov
// === havasar en ev arjeknerov ev tesaknerov (xist havasar)

//paymani operatorner
// 1.
// if() -> ete
// else if() -> hakarak depqum ete
// else -> hakarak depqum

// 2. Tearneri operator kam erakoxm payman
// a > b ? console.log(a) : console.log(b)

// 3. Switch case

//cikler

// 1. while(){}
// 2. do{} while()
// 3. for()

//continue -> bac e toxnum cikli qayl@
//breake -> kangnecnum e cikli ashxatanq@

//artacman operatorner
// 1. console.log()
// 2. alert()
// 3. document.write()

// String metodner
// 1.length -> cuyc e talis texti erkarutyun@ (tareri qanak@)
// 2.charAT(n) -> veradardznum e n-errord indexov tar@
// 3.at(n) -> veradardznum e n-errord indexov tar@, karox e stanal bacasakan tiv
// 4.indexOf("x") -> veradardznum e arajin patahac x tari index@, ete tar@ chi gtnvum veradardznum e -1
// 5.lastIndexOf("x") -> veradardznum e verjin patahac x tari index@, ete tar@ chi gtnvum veradardznum e -1
// 6.iincludes("x") -> stugum e texti mej x tar@ kam bar@ ka te voch, ete ka veradardznum e true hakarak depqum false
// 7.startsWith("x") -> stugum e text@ x tarov kam barov e sksvum te voch, veradardznum e true kam false
// 8.endsWith("x") -> stugum e text@ x tarov kam barov e verjanum te voch, veradardznum e true kam false




// console.log("Hello World") 
// let x = 5; 
// console.log(x);
// let y = 8;
// x = 12;
// console.log(x, y);

// const a = 4; 
// console.log(a);

// var c = 8;
// console.log(c);
// c = 10;
// console.log(c);

// var c = "Rob";
// console.log(c);

// var c = 5;
// console.log(c);

// let c;
// console.log(c);

// let x = 7;
// console.log(typeof x);

// let x;
// console.log(typeof x);


// let t = '',"",``
// let t = "12"
// console.log(typeof t);





//ctrl + f = man gal class@/tar@//


//......................................................JS.2.........................................................
//  Tvabanakan operatorner

// let a = 10;
// let b = 4;

// //artadryal
// console.log(a * b);
// let c = a * b;

// //gumarum
// console.log(a + b);

// //hanum
// console.log(a - b);
// console.log(b - a);

// //sovorakan bajanum
// console.log(a / b);

// //mnacortov bajanum
// console.log(a % b);

// console.log(a++);
// console.log(a);

// console.log(++a);
// console.log(a);

// let a = 4;
// let b = 3;

// let c = a + b;  //4 3 7
// a++             //5 3 7
// b++             //5 4 7

// c = ++a;        //6 4 6
// console.log(a);
// console.log(b);
// console.log(c);

// a-- //3 3 7
// b-- //3 2 7
// c = --a //2 2 2

// b++ //4 4

// a = 3 + ++b //8 5

// c = b++ //8 6 5

// a = ++c + ++b //13 7 6

// c-- //13 7 5

// b = --c + ++a //14 18 4

// c = b++ + 4;  //4 4 7
// a = c++ + ++b;  //12 5 8
// b++  
// a++  
// c++  
// //13 6 9
// c = a - --b;  //13 5 8
// b = c - --a;  //12 -4 8
// a = b + c;  //4 -4 8
// a++  //5 -4 8

// let a = 10;
// let b = 2;

// b = ++a - ++b //11 8
// c = a + b //11 8 19
// a++ //12 8 19
// b = ++c - --a //11 9 20
// a = b + c++ //29 9 21
// c++ //29 9 22
// a = ++c + --b //31 8 23
// b++ //31 9 23

// console.log(a,b,c);

// let x = 5;
// let y = "5";

// console.log(x == y); //true

// let x = 5;
// let y = "5";

// console.log(x === y); //false

//tiv@ tpum e kapuyt guymov isk text@ sev guynov



//...................................JS.3.......................................

// let a = 5;
// let b = 10;
// if (a > b) {
//     console.log(a - b);
// }
// console.log("Rob");

// if (b > a) {
//     console.log(b - a);
// }
// console.log("Mane");

// if (a === b) {
//     console.log(a + b);
// }
// console.log("Elen");

// if (a > b) {
//     console.log(a - b);
// } else if (b > a) {
//     console.log(b - a);
// } else {
//     console.log(a + b);
// }

// let x = prompt(); //prompt@ inputi tesak e
// console.log(x);

//Ezum enq text@ dardznel tiv apa prompt-ic araj dnum enq + , orinak 
//let x = +prompt();
//console.log(x);

// let x = +prompt("grir 1-10 cankacac tiv");
// if (x === 7) {
//     console.log(x * x);
// } else if (x > 10) {
//     console.log("false");
// } else if (x < 1) {
//     console.log("false");
// } else {
//     console.log(1);         
// }

// if (x < 1 || x > 10) {
//     console.log("false");
// } else {
//     console.log(x); 
// }
// // || -> kam (bavarar e vor mek@ chisht lini vor katarvi)

// if (x === 18 && x < 21) {
//     console.log(x);
// }
// // && -> ev (petk e erku paymann el chist lini vor gorci)

// let z = +prompt();
// let y = +prompt();
// let t = +prompt();

// if (y > t && y > z) {
//     console.log(y);
// } else if (z > t && z > y) {
//     console.log(z);
// } else if (t > y && t > z) {
//     console.log(t);
// }

// let x = +prompt("1");
// let y = +prompt("6");
// let z = +prompt("10");

// if (x == 1 || y == 6 || z == 10) {
//     console.log("true");
// }


//varjutyun 22

// let a = +prompt("")
// let b = +prompt("")
// let c = +prompt("")

// if (a < b && a < c) {
//     console.log(a);
// } else if (b < a && b < c) {
//     console.log(b);
// } else if (c < a && c < b) {
//     console.log(c);
// }

//varjutyun 23

// let a = +prompt()
// let b = +prompt()
// let c = +prompt()

// if (a == 1 || b == 1 || c == 1) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 24

// let a = +prompt()
// let b = +prompt()
// let c = +prompt()

// if (a == 2 && b == 2 || a == 2 && c == 2 || b == 2 && c == 2) {
//     console.log("true");
// } else {
//     console.log("false");
// }

// let a = +prompt();
// let b = +prompt();
// let c = +prompt();

//varjutyun 25
// if (a + b > c && a + c > b && c + b > a) {
//     console.log("y = 1");
// } else {
//     console.log("y = 2");
// }

//varjutyun 26
// if (a % 2 === 0 || b % 2 === 0 || c % 2 === 0) {
//     console.log("1");
// } else {
//     console.log("2");            
// }

//varjutyun 27
//



//.....................................JS.4.....................................................

// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);
// console.log(6);
// console.log(7);
// console.log(8);
// console.log(9);
// console.log(10);

// let i = 0;
// while (i <= 10) {
//     console.log(i);
//     i++
// }

// let i = 0;
// while (i <= 10) {
//     if (i % 2 !== 0) {
//         console.log(i);
//     }
//     i++
// }

// let i = 0;
// while (i <= 10) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
//     i++
// }

// === -> havasar e
// !== -> havasar che

// let i = 12;
// do {
//     console.log(i);
// } while (i < 10)

// let i = 8;
// do {
//     console.log(i);
//     i++
// } while (i < 10)

// let a = +prompt();
// let x = 1
// console.log("1 * " + a + "=" + 1 * a);
// console.log("2 * " + a + "=" + 2 * a);
// while (x <= 10) {
//     console.log(x + " * " + a + " = " + x * a);
//     x++
// }

//varjutyun 27
// let a = +prompt();
// let b = +prompt();
// let c = +prompt();

// if (b - a === c - b) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 28
// let a = +prompt();
// let b = +prompt();
// let c = +prompt();

// if (b / a === c / b) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 29
// let a = +prompt();
// let b = +prompt();
// let c = +prompt();

// if (a < b && a < c && b < c) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 30

// if (a > b && a > c && b > c) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjuyun 31
// let a = +prompt();
// let b = +prompt();
// let c = +prompt()
// let d = +prompt();

// if (a > b && a > c && a > d) {
//     console.log(a);
// } else if (b > a && b > c && b > d) {
//     console.log(b);
// } else if (c > a && c > b && c > d) {
//     console.log(c);
// } else if (d > a && d > b && d > c) {
//     console.log(d);
// }

//varjutyun 32
// let a = +prompt();
// let b = +prompt();
// let c = +prompt();
// let d = +prompt();

// if (a < b && a < c && a < d) {
//      console.log(a);
//  } else if (b < a && b < c && b < d) {
//      console.log(b);
//  } else if (c < a && c < b && c < d) {
//      console.log(c);
//  } else if (d < a && d < b && d < c) {
//      console.log(d);
//  }

//varjutyun 33
// let a = +prompt();
// let b = +prompt();
// let c = +prompt();
// let d = +prompt();

// if (a === 1 || b === 1 || c === 1 || d === 1) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 34

// if (a + b === c + d || a + c === b + d || a + d === c + b) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 35 

// if (a === b + c + d || b === a + c + d || c === a + b + d || d === a + b + c) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 36

// if (a === 1 && b === 1 || a === 1 && c === 1 ||
//     a === 1 && d === 1 || b === 1 && c === 1 || b === 1 && d === 1 || c === 1 && d === 1) {
//         console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 37

// if (b - a === c - b && c - b === d - c) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 38

// let m1 = b / a;
// let m2 = c / b; 
// let m3 = d / c;

// if (m1 === m2 && m2 === m3) {
//     console.log("true");
// } else {
//     console.log("false");
// }
// if (b / a === c / b && c / b === d / c)

//varjutyun 39

// let a = 5;
// let b = 10;
// let c = 7;
// let d = 18;

// if (a > b && b > c && c > d) {
//     console.log(d,c,b,a);
// } else if (a > b && b > c && d > c)

//a b c d
//a b d c
//a c b d
//a c d b
//a d b c
//a d c b

//varjutyun 40

// if (a > b && a > c && a > d && b > c && b > d && c > d) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//varjutyun 51
// let a = 753;
// let miavor = a % 10;         
// // let tasnavor = ((a - miavor) / 10) % 10;
// let tasnavor = (a % 100 - miavor) / 10;
// let harjuravor = (a - a % 100) / 100;
// // console.log(miavor,tasnavor,harjuravor);

// if (miavor === tasnavor + harjuravor) {
//     t = true;
// } else {
//     t = false
// }
// console.log(t);

//varjutyun 52
// let a = 220;
// let miavor = a % 10;
// let tasnavor = (a % 100 - miavor) / 10;
// let harjuravor = (a - a % 100) / 100;
// console.log(miavor,tasnavor,harjuravor);

// if (miavor === tasnavor || miavor === harjuravor || tasnavor === harjuravor) {
//     t = true;
// } else {
//     t = false;
// }
// console.log(t);


//.......................................JS.5............................................


// let t = tasnavor + harjuravor === miavor ? true : false;
// console.log(t);

//tpel bolor tver@ baci 12-ic ev 18-ic
// for (let i = 0; i < 20; i++) {
//     if (i !== 12 && i !== 18) {
//         console.log(i);
//     }
// }

// for (let i = 0; i < 20; i++) {
//     if (i === 12 || i === 18) {
//         continue;
//     } else if (i === 15) {
//         break; 
//     } else {
//         console.log(i);
//     }
// }

//continue -> bac e toxnum cikli qayl@
//breake -> kangnecnum e cikli ashxatanq@
//case -> if
//default -> else

// let myName = prompt();
// switch (myName) {
//     case "Robert":
//         alert(`Barev ${myName} jan`);
//         break;
//     case "Robert":
//         alert("Barev Rob jan");
//         break;
//     case "Mane":
//         alert("Barev Mane jan");
//         break;
//     case "Elen":
//         alert("Barev Elen jan");
//         break;
//     default:
//         alert("Barev dzez");
// }

// let num1 = +prompt("Գրիր առաջին թիվը");
// let operator = prompt("+,-,/,*");
// let num2 = +prompt("Գրիր երկրորդ թիվը");

// if (operator === "+" || operator === "-" || operator === "*" || operator === "/") {
//     switch (operator) {
//         case "+":
//             alert(num1 + num2);
//             break;
//         case "-":
//             alert(num1 - num2);
//             break;
//         case "*":
//             alert(num1 * num2);
//             break;
//         case "/":
//             if (num2 === 0) {
//                 alert("0-ի վրա բաժանել չի կարելի");
//             } else {
//                 alert(num1 / num2)
//             }
//     }
// } else {
//     alert("Սխալ մաթեմատիկական գործողություն")
// }
// 5
// +
// 9      

// console.log(12 / 0);


//..............................................JS.6.............................................


// document.write("<div class = 'item'>asdfgfsdSGG</div>")
// document.write("<table style='width:400px;height:400px;border:1px solid'>")
// for (let i = 0; i < 8; i++) {
//     document.write("<tr style='height:50px'>")
//     for (let j = 0; j < 8; j++) {
//         if (i % 2 === j % 2) {
//             document.write("<td style='width:50px;background:white'></td>")
//         } else {
//             document.write("<td style='width:50px;background:black'></td>")
//         }
//     }
//     document.write("</tr>")
// }
// document.write("</table>")

// document.write("<table style='width:400px;height:400px;border:1px solid'>")
// for (let i = 0; i < 8; i++) {
//     document.write("<tr style='height:50px'>")
//     for (let j = 0; j < 8; j++) {
//         if (i === j) {
//             document.write("<td style='width:50px;background:white'></td>")
//         } else {
//             document.write("<td style='width:50px;background:black'></td>")
//         }
//     }
//     document.write("</tr>")
// }
// document.write("</table>")

// String metodner
// 1.length -> cuyc e talis texti erkarutyun@ (tareri qanak@)
// 2.charAT(n) -> veradardznum e n-errord indexov tar@
// 3.at(n) -> veradardznum e n-errord indexov tar@, karox e stanal bacasakan tiv
// 4.indexOf("x") -> veradardznum e arajin patahac x tari index@, ete tar@ chi gtnvum veradardznum e -1
// 5.lastIndexOf("x") -> veradardznum e verjin patahac x tari index@, ete tar@ chi gtnvum veradardznum e -1
// 6.iincludes("x") -> stugum e texti mej x tar@ kam bar@ ka te voch, ete ka veradardznum e true hakarak depqum false
// 7.startsWith("x") -> stugum e text@ x tarov kam barov e sksvum te voch, veradardznum e true kam false
// 8.endsWith("x") -> stugum e text@ x tarov kam barov e verjanum te voch, veradardznum e true kam false
// 9.slice(a,b)--textic vercnum e mijakayqi skizb@ a tivn e verc@ b,b-n chi mtnum mijakayqi mej
// 10.toUpperCase();--mecatar
// 11.toLowerCase();--poqratar
// 12.reaplace(x,y)--x-i poxaren dnum e y
// 13.reaplaceALL(x,y)--bolor xeri poxaren dnum e y




// let text = "Hayastan";
// console.log(text.length);

// let str1 = text.charAt(0);
// console.log(str1);
// console.log(text.charAt(6));

// let str2 = text.at(-1);
// console.log(str2);

// let str3 = text[2];
// console.log(str3);

// let index1 = text.indexOf("y");
// console.log(index1);

// let index2 = text.indexOf("a");
// console.log(index2);

// let index3 = text.lastIndexOf("a");
// console.log(index3);

// let index4 = text.indexOf("F")
// console.log(index4);

// console.log(text.includes("H"));
// console.log(text.includes("h"));
// console.log(text.includes("tan"));

// console.log(text.startsWith("Hay"));
// console.log(text.startsWith("a"));

// console.log(text.endsWith("k"));
// console.log(text.endsWith("n"));


// let str4 = text.slice(0,4);
// let srt5 = text.slice(2);


// console.log(str4);

// text = text.toUpperCase();
// text = text.toLowerCase();

// console.log(text);


// let newText1 = text.replace("a","#")
// let newText1 = text.replaceAll("a","#")

// console.log(newText1);
// let str = "Barev Dzez."

// for (i = 0; i < str.length; i++){ 
//     console.log(str[i]);
// }

let text = "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempora, rerum?";

let newText = "";


for (let i = 0; i < text.length; i++) {
    if (text[i] === " ") {
        newText = newText + " " + text[i + 1].toUpperCase();
    } else if (text[i - 1] === " ") {
        continue;
    } else {
        newText = newText + text[i];
    }

}
console.log(newText);


