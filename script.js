const acordians = document.querySelectorAll('.acordian');/*document.querySelectortAll('.acordian');*/
acordians.forEach(acordian => {
    const icon = acordian.querySelector('.icon');
    const answer = acordian.querySelector('.answer');
    acordian.addEventListener('click', ()=>{
        if(icon.classList.contains('active')){
            icon.classList.remove('active');
            answer.style.maxHeight = null;
        }
        else{
            icon.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    })
});
/*const acordians = document.querySelectorAll('.acordian');
acordians.forEach(acordian => {
     const icon = acordian.querySelector('.icon');
     const answer = acordian.querySelector('.answer');
     acordian.addEventListener('click', ()=>{
        if(icon.classList.contains('active')){
            icon.classList.remove('active');
            answer.style.maxHeight = null;
        }
        else{
                icon.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            
        }

     })
});*/

const name = document.querySelector(".append");
name.innerText= name.innerText + "apna college"