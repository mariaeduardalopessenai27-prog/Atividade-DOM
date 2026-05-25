const caixa = document.getElementById('caixa-magica');


let tamanhoAtual = 300;


document.addEventListener('keydown', (event) => {
    
 
    caixa.style.backgroundColor = 'white';


    const tecla = event.key.toUpperCase();

    
    caixa.innerText = event.key === ' ' ? 'Espaço' : event.key;


    switch (tecla) {
        case 'R':
            caixa.style.backgroundColor = 'red'; 
            break;
            
        case 'B':
            caixa.style.backgroundColor = 'blue'; 
            break;
            
        case 'G':
            caixa.style.backgroundColor = 'green'; 
            break;
            
        case 'ENTER':
           
            tamanhoAtual += 40;
            caixa.style.width = tamanhoAtual + 'px';
            caixa.style.height = tamanhoAtual + 'px';
            break;
            
        case 'SHIFT':
           
            if (tamanhoAtual > 40) {
                tamanhoAtual -= 40;
                caixa.style.width = tamanhoAtual + 'px';
                caixa.style.height = tamanhoAtual + 'px';
            }
            break;
            
        case 'BACKSPACE':
           
            document.body.innerHTML = '';
            break;
            
        default:
           
            break;
    }
});