
function fatchData() {
    const url = "http://localhost:5000/getuser";  
    fetch(url)
    .then(res => res.json())
    .then(data => document.body.innerHTML += data.map(user =>
        `
         <div>
         <button onclick="deleteFun('${user._id}', this)">Delete</button>
            <p>Name: ${user.name} </p>
            <p>Email: ${user.email} </p>
            <p>Age: ${user.age}</p>
            <p>Role: ${user.role}</p>
        </div>
        
        `
    ).join(" "))
}

document.getElementById("Btn").addEventListener("click", fatchData);

function deleteFun(id ,Btn){
    fetch(`http://localhost:5000/delete/${id}` , {method : `DELETE`})
    .then(async res => {
       const data=await res.json()
       if(!res,ok){
        throw new Error(data.massage || "Erorr")
       }
       Btn.parentElement.remove()
    })
}

