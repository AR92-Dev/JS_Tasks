for(let i=0;i<=9;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){
                    if((k*k)%10===k){
                        document.write(`${k}<br>`)
                    }

                }
                else{
                    if((Number(`${j}${k}`)*Number(`${j}${k}`))%100===Number(`${j}${k}`)){
                        document.write(`${j}${k}<br>`)
                    }
                    else{
                        console.log("Nothing");
                    }
                }
            }
            else{
                if((Number(`${i}${j}${k}`)*Number(`${i}${j}${k}`))%1000===Number(`${i}${j}${k}`)){
                        document.write(`${i}${j}${k}<br>`)
                    }
            }
        }
    }
}