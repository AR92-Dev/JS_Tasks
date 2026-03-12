const num = ['1', '2', '3', '4','5'];
for(i=0;i<5;i++){
    if(i===0){

    }
    else{
        document.write("<br>")
    }
    for(j=0;j<5;j++){
        if(i===0){
            document.write(num[i]);
        }
        else if(i===1){
            if(j>2){
                document.write(num[(i)]);
            }
            else{
                document.write(num[(i-1)]);
            }
        }
        else if(i===2){
            if(j>1){
                document.write(num[(i)]);
            }
            else{
                document.write(num[(i-2)]);
            }
        }
        else if(i===3){
            if(j>0){
                document.write(num[(i)]);
            }
            else{
                document.write(num[(i-3)]);
            }
        }
        else if(i===4){
                document.write(num[(i)]);
        }
        
    }
}