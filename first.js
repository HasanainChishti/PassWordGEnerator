let pass = document.getElementById("pass");
let num = document.getElementById("num");
let char = document.getElementById("char");
let range = document.getElementById("range");
function generatePass() {
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let ans = "";
  num.checked == true ? (str += "0123456789") : str;
  char.checked == true ? (str += "@$%&(){};") : str;
  console.log("range", range.value);

  for (let i = 0; i < range.value; i++) {
    console.log(Math.floor((Math.random())* (str.length - 1)));
    
    ans += str[Math.floor(Math.random() * str.length - 1)];
    console.log(ans);
    
  }
  pass.innerHTML = ans+`<p style="color:white">range is ${range.value}</p>`;
}
range.addEventListener("change", () => {
  generatePass();
});
num.addEventListener("click", () => {
  generatePass();
  console.log("clicked");
});
char.addEventListener("change", () => {
  generatePass();
});
