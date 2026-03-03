function add(){
    let inp = document.querySelector(".form-control")
    console.log(inp.value);
    if(inp.value){
        let list = document.querySelector(".list")
        let li = document.createElement("li")
        li.innerHTML = inp.value
        list.append(li)
        inp.value = ""
    }else{
        alert("nimadir yozing")
    }
    
}

function knopka(event, tugma){
    if (event.keyCode == 46){
         let inp = document.querySelector(".form-control")
    console.log(inp.value);
    if(inp.value){
        let list = document.querySelector(".list")
        let li = document.createElement("li")
        li.innerHTML = inp.value
        list.append(li)
        inp.value = ""
    }else{
        alert("nimadir yozing")
    }
    }



    else if (event.keyCode == 46){
         let inp = document.querySelector(".form-control")
    console.log(inp.value);
    if(inp.value){
        let list = document.querySelector(".list")
        let li = document.createElement("li")
        li.innerHTML = inp.value
        list.append(li)
        inp.value = ""
    }else{
        alert("nimadir yozing")
    }
    
   
    
}
   
    
}

