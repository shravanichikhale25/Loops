
var ptr="";
for(i=1;i<=4;i++)
{
    for(j=0;j<=i;j++)   //space
    {
        ptr+=" ";
    }
    for(k=4;k>=i;k--)   //star
    {
        ptr+="*"
    }
    ptr+="\n"
}
console.log(ptr);