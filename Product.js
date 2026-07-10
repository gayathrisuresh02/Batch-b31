var url = "https://fakestoreapi.com/products";
var output = "";
fetch(url)
       .then(response => response.json())
    .then(data => {
        console.log(data)
        for (let i = 0; i < data.length; i++) {
            output += `<div class='card'><h3>${data[i].title}</h3><img src="${data[i].image}"/><p>${data[i].price}</div>`
        }
            document.getElementById("result").innerHTML = output;
    })
