for(let i=0;i<=2;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if(Number(`${j}${k}`)%(j*k)===0){
                        document.write(`${j}${k}   `)
                    }
                }
            }
            else{
                if(Number(`${i}${j}${k}`)%(i*j*k)===0){
                        document.write(`${i}${j}${k}   `)
                    }
            }
        }
    }
}