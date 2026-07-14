    
let a =Number(prompt("Enter the first number: "));
let b =Number(prompt("Enter the second number: "));
let c =Number(prompt("Enter the third number: "));


document.write("a="+a);
document.write("<br>");
document.write("b="+b)
document.write("<br>");
document.write("c="+c);
document.write("<br>");
let root1, root2;
let discriminant=(pow(b,2)-4*a*c);


if (discriminant > 0)
 {
    root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    root2 = (-b - Math.sqrt(discriminant)) / (2 * a);

    document.write("The roots of quadratic equation are"+ root1);
    document.write("and"+root2);
}

else if (discriminant == 0) 
{
    root1 = root2 = -b / (2 * a);
    document.write("The roots of quadratic equation are"+ root1);
    document.write("and"+root1);
}

else {
    let realPart = (-b / (2 * a)).toFixed(2);
    let imagPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(2);

document.write("The roots of quadratic equation are"+realPart);
document.write("<br");
document.write("The roots of quadratic equation are"+imagPart);

}