//Problem - 1
function newPrice(currentPrice , discount){
    
    let discountedPrice = "invalid";

    if(typeof currentPrice === 'number' && typeof discount==='number'){
        if((!(discount < 0 || discount > 100))){
            
            discount = (currentPrice * discount)/100;
            
            discountedPrice = currentPrice - discount;

        }

        if(typeof discountedPrice === 'number'){
            return discountedPrice.toFixed(3);

        }
        else{
            return "invalid"
        }
    }
    return discountedPrice;
}
// console.log(newPrice(2500, 35));


// Problem-2
function validOTP(otp){

    if(!(typeof otp === 'string')){
        return 'invalid';
    }
    
    if((otp.length === 8 ) && (otp.startsWith('ph-'))){
        return true;
    }
    return false;
}
// console.log(validOTP('ph-12345'));


// Problem-3
function finalScore(omr){

    let right = omr.right;
    let wrong = omr.wrong;
    let skip = omr.skip;

    let total = right + wrong + skip;
    if(!(total===100)){
        return "invalid";
    }
    
    right = right*1 ;
    wrong = wrong* -0.5 ;
    skip = skip * 0 ;
        
    let mark = right + wrong + skip ;
    totalMark = Math.round(mark);

    return totalMark;

}
// const omr = {right:67, wrong:33, skip:0};
// console.log(finalScore(omr));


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


// Problem = 5;
function analyzeText(str){

    if(!(typeof str === 'string')){
        return "invalid";
    }

    let result = {};

    let words = str.split(" ");
    console.log(words);

    let text = words.join('');
    console.log(text);
    let token = text.length;
    console.log(token);


    let longest = 0; 
    let longWord = '';

    for(const word of words){
        if(word.length>longest){
            longest = word.length;
            longWord = word;
        }
    }
    return result = {longWord:longWord, token:token}

}
// const text = analyzeText('keep coding keep shining');
// console.log(text);