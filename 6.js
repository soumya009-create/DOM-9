let input=document.querySelector("input")
let check=document.querySelector("button")
let text=document.querySelector("h1")

text.textContent=''
check.addEventListener("click",()=>{
      
    if(checking(input.value)==true){
        text.textContent='True'
    }else{
        text.textContent=
        'False'
    }
   
})

function checking(text){
    let n=text.length
    for(let i=0;i<=n/2;i++){
       if(text[i]!=text[n-i-1]){
        return false
       }
    }
    return true
}