function adicionarTarefa() {
    let valorDoInput = document.querySelector('input').value;

    let li = document.createElement('li');
    li.innerHTML=valorDoInput + "<span>x</span>";

    document.querySelector('ul').appendChild(li);

    
    
}

