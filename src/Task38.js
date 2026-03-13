for(let i=0;i<=2;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if(j===(k*k)){
                        document.write(`${j}${k} and the square is:${k*k} <br>`)
                    }
                }
            }
            else{
                if(i===(k*k)){
                        document.write(`${i}${j}${k} and the square is:${k*k} <br>`)
                    }
            }
        }
    }
}