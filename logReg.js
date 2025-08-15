 function yourname(){
        let username = prompt("Enter your name");
        alert("Welcome," + username);
        
        }

function checkAccountType(selectElement) {
    addEventListener("change", function () {
    const otherForm = document.getElementById('other-Form');

    if(selectElement.value === 'other'){

        otherForm.style.display = 'block';
    }else{
        otherForm.style.display = 'none';
    }

});

}

const selectElement = getElementById("accountfor");
checkAccountType(selectElement);

