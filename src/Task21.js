for(let i=0;i<=1;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i+k+j===5){
                if(i===0){
                    document.write(j,k+"  ")
                }
                else{
                    document.write(i,j,k+"  ")
                }
            }
            
        }
    }
}