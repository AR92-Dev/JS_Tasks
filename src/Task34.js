for(let i=0;i<=1;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if(Number(`${j}${k}`)<Number(`${k}${j}`)){
                        document.write(`${j}${k}<${k}${j}<br>`)
                    }
                }
            }
            else{
                if(Number(`${i}${j}${k}`)<(`${k}${j}${i}`)){
                        document.write(`${i}${j}${k}<${k}${j}${i}<br>`)
                    }
            }
        }
    }
}