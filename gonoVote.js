// Problem - 4
function gonoVote(array){


    if(!(Array.isArray(array))){
    
        return "invalid";
    }
    
    let target1 = 'ha';
    let target2 = 'na';

    let count1 = 0;
    let count2 = 0;

   

    for(let i=0 ; i<array.length; i++){
        // console.log(item);
        if(array[i] === target1){
            count1 = count1 + 1;
        }
        else if (array[i] === target2){

            count2 = count2 + 1;
        }

    }
    
    if(count1>count2){
        return true;
    }
    else if(count1 === count2){
        return "equal";
    }
    else{
        return false
    }
    
    
}
// const array = gonoVote(['ha', 'na', 'ha', 'na', 'na']);
// console.log(array);