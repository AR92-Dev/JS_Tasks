for(let i=0;i<=5;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
                if(i===0){
                    if(k===0){

                    }
                    else{
                        if(Number(`${k}${j}`)%3===0){
                            document.writeln(`The Number ${j}${k} and the revers ${k}${j} % 3 =0 <br>`)
                        }
                    }
                }
                else{
                    if(Number(`${k}${j}${i}`)%3===0){
                        document.writeln(`The Number ${i}${j}${k} and the revers ${k}${j}${i} % 3 =0 <br>`)
                    }
                    
                }
            
            
        }
    }
}