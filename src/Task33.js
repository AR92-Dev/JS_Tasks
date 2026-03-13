for(let i=0;i<=2;i++){
    for(let j=0;j<=9;j++){
        for(let k=1;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if(j===k){
                        document.write(`${j}${k}<br>`)
                    }
                }
            }
            else{
                if(((i===j)||(j===k))){
                        document.write(`${i}${j}${k}<br>`)
                    }
            }
        }
    }
}