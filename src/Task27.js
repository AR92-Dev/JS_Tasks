for(let i=0;i<=1;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if((k-j)===2){
                        document.write(`${j}${k}   `)
                    }
                }
            }
            else{
                if(((k-j)-i)===2){
                        document.write(`${i}${j}${k}   `)
                    }
            }
        }
    }
}