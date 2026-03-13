for(let i=0;i<=4;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if((j*k)%5===0){
                        document.write(`${j}${k}<br>`)
                    }
                }
            }
            else{
                if(((i*j)*k)%5===0){
                        document.write(`${i}${j}${k}<br>`)
                    }
            }
        }
    }
}