
var ptr="";
for(i=1;i<=4;i++)
{
    for(j=3;j>=i;j--)   //spaces
    {
        ptr+=" ";
    }
    for(k=1;k<=i;k++)   //stars
    {
        ptr+="*";
    }
    ptr+="\n";
}
console.log(ptr);