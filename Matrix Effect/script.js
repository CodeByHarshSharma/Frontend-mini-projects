let word  = document.querySelector('h3');
let characters = 'ABCDEFGHIJKLMNOPQRSTUWXYZabcdefghijklmnopqrstuvwxyz';
let text = word.innerText;

let iteration = 0;

word.addEventListener('mouseenter',function(){
    
    setInterval(() => {
        const str = text.split('').map((char, index) => {
            if(index < iteration){
                return char;
            }
            return characters.split('')[Math.floor(Math.random()*53)]
        }).join('')
        
        word.innerText = str;

        iteration += 0.5

    }, 30);
})