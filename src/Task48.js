for(let i=0;i<=9;i++){
    for(let j=0;j<=9;j++){
        for(let k=0;k<=9;k++){
            if(i===0){
                if(j===0){

                }
                else{
                    if(isPrime(Number(`${k}${j}`))){
                        document.write(`${j}${k}<br>`)
                    }
                }
            }
            else{
                if(isPrime(Number(`${k}${j}${i}`))){
                        document.write(`${i}${j}${k}<br>`)
                    }
            }
        }
    }
}

function isPrime(num) {
    if (num <= 1) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    for (let x = 3; x <= Math.sqrt(num); x += 2) {
        if (num % x === 0) return false;
    }
    return true;
}