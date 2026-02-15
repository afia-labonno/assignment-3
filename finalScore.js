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
const omr = {right:30, wrong:30, skip:40};
console.log(finalScore(omr));