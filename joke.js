  let input = document.getElementById("input")  
        let element = document.getElementById("id")    
        
        function fatchdata(){
     
          fetch("https://icanhazdadjoke.com/", {
                headers: {
                "Accept": "application/json"
                }
            })
            .then(res=>{
                console.log(res)
                return res.json()
            })
            .then(data=>{
                console.log(data)
                 input.innerText = data.joke;

            })
            .catch(error=>{
                console.log(error)
                input.innerText = "erroe:"+error;
                ;
            })
        }
       
       
            element.addEventListener("click",fatchdata)
      