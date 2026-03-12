const characters = ['A', 'B', 'C', 'D','E'];
for(i=0;i<5;i++){
    if(i===0){

    }
    else{
        document.write("<br>")
    }
    for(j=0;j<5;j++){
        if(i===0){
            document.write(characters[i]);
        }
        else if(i===1){
            if(j>2){
                document.write(characters[(i)]);
            }
            else{
                document.write(characters[(i-1)]);
            }
        }
        else if(i===2){
            if(j>1){
                document.write(characters[(i)]);
            }
            else{
                document.write(characters[(i-2)]);
            }
        }
        else if(i===3){
            if(j>0){
                document.write(characters[(i)]);
            }
            else{
                document.write(characters[(i-3)]);
            }
        }
        else if(i===4){
                document.write(characters[(i)]);
        }
        
    }
}