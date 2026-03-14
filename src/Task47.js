for(let i=0;i<=9;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if((j*j*j)+(k*k*k)===Number(`${j}${k}`)){
                        document.write(`${j}${k}<br>`)
                    }
                    else{
                        console.log("Nothing");
                    }
                }
            }
            else{
                if((i*i*i)+(j*j*j)+(k*k*k)===Number(`${i}${j}${k}`)){
                        document.write(`${i}${j}${k}<br>`)
                    }
            }
        }
    }
}