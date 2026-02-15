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