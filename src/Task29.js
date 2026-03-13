for(let i=0;i<=4;i++){
    for(let j=0;j<=9;j++){
        for(let k=1;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if((j-1)===(k)){
                        document.write(`${j}${k}   `)
                    }
                }
            }
            else{
                if(((i-1)===(j)&&(j-1)===(k))){
                        document.write(`${i}${j}${k}   `)
                    }
            }
        }
    }
}