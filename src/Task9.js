let num9=Number(prompt("For Task 9 Please Enter any number to find a Fibonacci sequence : "));
let index_1=0;
let index_2=1;
let newsum=0;
let tempsum=index_2;
let tempsum_1=0;
newsum=index_1+index_2;
document.write(index_1);
document.write(index_2);
document.write(newsum)
for(i=num9;i>=1;i--){
    tempsum_1=newsum;
    newsum+=tempsum;
  tempsum=tempsum_1;
  document.write(newsum)
}