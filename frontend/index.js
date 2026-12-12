//alert("Hello from js");
var users = [
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
    
]
var cid=0;

function toggleuser() {
    cid=1-cid;

    var userImage=document.getElementById("userImage");
    var userName=document.getElementById("userName");
    var userGender=document.getElementById("userGender");

    userImage.src=users[cid].image;
    userName.innerHTML=users[cid].name;
    userGender.innerHTML=users[cid].gender;
    

}

function randomuser() {
    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
        .then(function(data){

            var userImage=document.getElementById("userImage");
            var userName=document.getElementById("userName");
            var userGender=document.getElementById("userGender");

            userImage.src=data.results[0].picture.large;
            userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
            userGender.innerHTML=data.results[0].gender;
        })
        .catch(function(err){
            console.log("Error Occured"+err);
        })
}