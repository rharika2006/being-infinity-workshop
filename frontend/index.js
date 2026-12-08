const users=[{
    "name"  : "John Doe",
    "gender": "Male",
    "image" : "john.png"
},      
{
    "name"  : "Jane Doe",
    "gender": "Female",
    "image" : "jane.png"
}
]
var curid=0;
    function toggleUser(){
        if(curid==0){
            curid=1;
        }else{
            curid=0;
        }   
        const userimage = document.getElementById("user-image");
        userimage.src = users[curid].image;
        const username = document.getElementById("user-name");
        username.innerHTML = users[curid].name;
        const usergender = document.getElementById("user-gender");
        usergender.innerHTML = users[curid].gender;
    }
    function randomUser(){
        fetch('https://randomuser.me/api/')
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            const userimage = document.getElementById("user-image");
            userimage.src = data.results[0].picture.medium;
            const usergender = document.getElementById("user-gender");
            usergender.innerText= data.results[0].gender;
            const username = document.getElementById("user-name");
            username.innerText= data.results[0].name.first + " " + data.results[0].name.last;
        })
    }
        