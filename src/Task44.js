for(let i=0;i<=9;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if((Number(`${j}${k}`)-Number(`${k}${j}`))%9===0){
                        document.write(`${j}${k}<br>`)
                    }
                    else{
                        console.log("Nothing");
                    }
                }
            }
            else{
                if((Number(`${i}${j}${k}`)-Number(`${k}${j}${i}`))%9===0){
                        document.write(`${i}${j}${k}<br>`)
                    }
            }
        }
    }
}