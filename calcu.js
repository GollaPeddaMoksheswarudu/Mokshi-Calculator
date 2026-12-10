let card = document.getElementsByClassName("card")
let main = document.getElementsByClassName("main")
let sub = document.getElementsByClassName("sub")
let row = document.getElementsByClassName("row")
let display = document.querySelector("#display input")
let empty =''
for (i=0;i<=sub.length-1;i++){
    sub[i].onclick =function(){
        if(this.textContent == "AC"){
            empty ='';
            display.value= empty;
            
        }
        else if(this.textContent == "Del"){
            empty = empty.slice(0, -1);
            display. value = empty;

        }else if(this.textContent == "="){
            empty= eval(empty).toString();
            display.value = empty;
        }
        else{
            empty+=this.textContent;
            display.value = empty;
        }
    
    }
}