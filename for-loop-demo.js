for(let i=1;i<=5;i++)
{
    console.log(i);
}

console.log("**********");

let n=0;
for(let k=1;k<=100;k++)
{
    if(k%2==0 && k%5==0)
    {
        n++;
        console.log(k);
        if(n==5)
        {
            break;
        }
    }
}

