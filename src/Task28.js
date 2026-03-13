for(let i=0;i<=4;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if(j===(k-1)){
                        document.write(`${j}${k}   `)
                    }
                }
            }
            else{
                if((i===(j-1)&&j===(k-1))){
                        document.write(`${i}${j}${k}   `)
                    }
            }
        }
    }
}