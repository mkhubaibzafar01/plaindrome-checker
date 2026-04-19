const input = document.getElementById('text')
const checkBtn = document.getElementById('btn')
const resultDisplay = document.getElementById('result')
checkBtn.addEventListener('click',function(){
    const value =  input.value
    const cleanValue = value.toLowerCase(); 
    const reversedValue = cleanValue.split('').reverse().join('');
    console.log('Original:',cleanValue)
    console.log('Reversed:', reversedValue)
    if( cleanValue === reversedValue){
        resultDisplay.innerText = `Yes! "${value}" is a Palindrome! ✅`;
        resultDisplay.style.color = "#2b47c5";
    }else {
        resultDisplay.innerText = `No! "${value}" is not a Palindrome. ❌`;
        resultDisplay.style.color= '#610309'
    }
    input.addEventListener('keydown',function(e){
        if(e.key === 'Enter'){
            checkBtn.click();
        }
    })
})