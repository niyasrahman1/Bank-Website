const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const accountNumber = document.getElementById("accountNumber").value;
        const password = document.getElementById("password").value;

        // Create user object
        const user = {
            name: name,
            accountNumber: accountNumber,
            password: password,
            balance: 0,
            transactions: []
        };

        // Save user
        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration successful!");

        window.location.href = "login.html";

        registerForm.reset();

    });

}

// login form

const loginForm = document.getElementById('loginForm');

if(loginForm){
    loginForm.addEventListener("submit" , function (event){
        event.preventDefault();


        const loginAccountNumber = document.getElementById('accountNumber').value;
        const loginPswd = document.getElementById('password').value;


        const user = JSON.parse(localStorage.getItem("user"));

        if(!user){
            alert("Please register first");

           

        }

        // checking the account;

        if(loginAccountNumber === user.accountNumber && loginPswd === user.password){

            localStorage.setItem("login","true");
            
            window.location.href = "dashboard.html";



        }else{
            alert("Wrong account number or password");
        }
        loginForm.reset();
    })
}



// // dashboard

let user = JSON.parse(localStorage.getItem("user"));

const balance = document.getElementById('balance');


if(balance){

    // display name

    document.getElementById("userName").innerText =
        user.name;

    // display account number

    document.getElementById("accountNumber").innerText =user.accountNumber;

    // display the balance 
    
     document.getElementById("balance").innerText =
            "₹" + user.balance;


}

// deposite

const depositeFrom = document.getElementById('depositForm');

if(depositeFrom){
    depositeFrom.addEventListener("submit", function(event){
        event.preventDefault();

        const  amount = Number(document.getElementById('depositAmount').value);


        if(amount < 0){

            alert("Enter a valid amount");

           
        }

        // add the amount to balance

        user.balance = user.balance + amount;


        //  add transactions

        user.transactions.push( {
            type : "Deposit",
            amount : amount,
            date : new Date().toLocaleString()

        })

        //  save account user 

        localStorage.setItem("user",JSON.stringify(user));

        // update balance;

        document.getElementById('balance').innerText = "$" + user.balance;

        // clear input

        depositeFrom.reset();

        alert("Money Succesfully Deposited");


    })
}

//  withdraw

const withdrawForm = document.getElementById('withdrawForm');

if(withdrawForm){
    withdrawForm.addEventListener("submit" , function(event){
        
        event.preventDefault();


        const amount = Number(document.getElementById('withdrawAmount').value);


        if(amount <= 0){

            alert("Enter a valid Amount");

             return;
            
        }

        if(amount > user.balance){

            alert("Insufficient balance");

             return;
            
            

        }

        // subtract the amount

        user.balance = user.balance - amount;

        // add transaction 

        user.transactions.push({
            type : "withdraw",
            amount : amount,
            date : new Date().toLocaleString()

        })

        // to save the transaction

        localStorage.setItem("user" , JSON.stringify(user));

        // balance update

       document.getElementById('balance').innerText = "$" + user.balance

       withdrawForm.reset();

       alert("Money withdrawn successfully.");
       


    })
}

// transfer amount

const transferForm = document.getElementById('transferForm');

if(transferForm){
    transferForm.addEventListener("submit", function (event){
        event.preventDefault();

        const receiver = document.getElementById('receiverAccount').value;

        const transferAmount = document.getElementById('transferAmount').value;

        if(receiver === ""){

            alert("Enter a valid account number");

            return;
        }

        if( transferAmount <= 0){

            alert("Enter a valid amount");

            return;



        }

        if(transferAmount > user.balance){

            alert("Insufficient balance");

            return;


        }

        user.balance = user.balance - transferAmount;
        
        // add transaction 

        user.transactions.push({

            type:"transfer",

            amount : transferAmount,

            receiver :receiver,

            date : new Date().toLocaleString()


        })

        // save

        localStorage.setItem("user", JSON.stringify(user));

        // update the balance;


        document.getElementById('balance').innerText = "$" + user.balance;

        transferForm.reset();

        alert("Money Succesfully transferred");



    })
}

// /// logout

const logoutBtn =
    document.getElementById("logoutBtn");


const mobileLogoutBtn =
    document.getElementById("mobileLogoutBtn");


function logout() {

    localStorage.setItem("login", "false");

    window.location.href = "login.html";

}


if (logoutBtn) {

    logoutBtn.addEventListener("click", logout);

}


if (mobileLogoutBtn) {

    mobileLogoutBtn.addEventListener("click", logout);

}


