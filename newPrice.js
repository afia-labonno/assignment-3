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