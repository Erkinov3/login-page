// function login() {
//     let l = "123";
//     let p = "123";
//     let login = document.getElementById("login").value;
//     let parol = document.getElementById("password").value;

//     if (login == l && parol == p) {
//         document.getElementById("message").innerHTML = `Saytga kirishingiz mumkun <a href="enter.html">Kirish</a>`;
//         document.getElementById("login").style.backgroundColor = '#ACFB64'
//         document.getElementById("password").style.backgroundColor = '#ACFB64'
//     } else {
//         document.getElementById("message").innerHTML = "Login yoki parol xato";
//         document.getElementById("login").style.backgroundColor = '#ED1C24'
//         document.getElementById("password").style.backgroundColor = '#ED1C24'
//     }

// }

///////////////////////////////////////////////////////////

function login() {
    let l = "123";
    let p = "123";
    let loginInput = document.getElementById("login");
    let passInput = document.getElementById("password");
    let msg = document.getElementById("message");

    let isCorrect = (loginInput.value === l && passInput.value === p);

    msg.innerHTML = isCorrect
        ? ` Saytga kirishingiz mumkin <a href="enter.html">Kirish</a>`
        : ` Login yoki parol xato`;

    loginInput.style.backgroundColor = isCorrect ? '#ACFB64' : '#ED1C24';
    passInput.style.backgroundColor = isCorrect ? '#ACFB64' : '#ED1C24';
}
