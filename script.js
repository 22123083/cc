function calculate(){
    let a=parseFloat(document.getElementById("s1").value);
    let b=parseFloat(document.getElementById("s2").value);
    let c=parseFloat(document.getElementById("s3").value);
    let d=parseFloat(document.getElementById("s4").value);
    let cgpa=(a+b+c+d)/4;
    document.getElementById("result").innerHTML="CGPA = "+cgpa.toFixed(2);
}