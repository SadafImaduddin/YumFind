const search = document.querySelector('.search');
const foods = document.querySelectorAll('.food');

search.addEventListener('keyup', function(event){
    const word = event.target.value.toLowerCase();
    
    foods.forEach(function(item){
        item.querySelector('p').textContent.toLowerCase().includes(word) ? (item.style.display = 'block'):(item.style.display = 'none');
    })
})

