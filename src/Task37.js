for(let i=0;i<=4;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if(Number(`${k}${j}`)%2===0){
                        document.write(`${j}${k} Reverse :${k}${j} is even <br>`)
                    }
                }
            }
            else{
                if(Number(`${k}${j}${i}`)%2===0){
                        document.write(`${i}${j}${k} Reverse: ${k}${j}${i} is even <br>`)
                    }
            }
        }
    }
}