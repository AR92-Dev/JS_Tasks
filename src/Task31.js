for(let i=0;i<=4;i++){
    for(let j=0;j<=9;j++){
        for(let k=1;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if((j+k)>10){
                        document.write(`${j}${k}=${j+k}<br>`)
                    }
                }
            }
            else{
                if((i+j+k)>10){
                        document.write(`${i}${j}${k}=${i+j+k}<br>`)
                    }
            }
        }
    }
}