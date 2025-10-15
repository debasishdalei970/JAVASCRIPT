function calculator (a,b,operator)
{
  if (operator==='+')
   {
      console.log(a+b);
   } 
   else if (operator==='-')
  {
      console.log(a-b);
   }
   else if (operator==='*')
   {
      console.log(a*b);
   } 
    else
   {
      console.log("invalid operator");
  }
        

}
      calculator(10,20,'+');  