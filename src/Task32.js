for(let i=0; i<=5; i++){ 
    for(let j=0; j<=9; j++){
        for(let k=0; k<=9; k++){ 
            if (i === 5 && (j !== 0 || k !== 0)) {
                continue; 
            }

            if(i===0){
                if(j===0){
                    if(k === 2){
                        document.write(`${k} = ${k} <br>`);
                    } else if (k > 2){
                        for(let p=2; p<k; p++){
                            if(k % p === 0){
                                break; 
                            }
                            if(p === k - 1){
                                document.write(`${k} = ${k} <br>`);
                            }
                        }
                    }
                }
                else{
                    if((j+k) === 2){
                        document.write(`${j}${k} = ${j+k} <br>`);
                    } else if ((j+k) > 2){
                        for(let p=2; p<(j+k); p++){
                            if((j+k) % p === 0){
                                break; 
                            }
                            if(p === (j+k) - 1){
                                document.write(`${j}${k} = ${j+k} <br>`);
                            }
                        }
                    }
                }
            }
            else{
                if((i+j+k) === 2){
                    document.write(`${i}${j}${k} = ${i+j+k} <br>`);
                } else if ((i+j+k) > 2){
                    for(let p=2; p<(i+j+k); p++){
                        if((i+j+k) % p === 0){
                            break; 
                        }
                        if(p === (i+j+k) - 1){
                            document.write(`${i}${j}${k} = ${i+j+k} <br>`);
                        }
                    }
                }
            }
            
        }
    }
}