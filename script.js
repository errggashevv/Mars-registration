let inp1 = document.querySelector('#inp1')
let inp2 = document.querySelector('#inp2')
let btn = document.querySelector('button')

btn.addEventListener('click',()=>{
    if(inp1.value.toLowerCase() == 'abdulaziz' && inp2.value == 2007 ){
        window.location.href = './index2.html'
    }else{
        alert('ERROR')
    }
})


