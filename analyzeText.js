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