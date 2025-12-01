// Simulating an e-commerce order processing system using callbacks

// function checkInventory() {
//     setTimeout(() => {
//          console.log(`Checking the inventory`);
//     }, 2000);
    
// }

// function createOrder() {
//     setTimeout(() => {
//         console.log(`Creating an order`);
//     }, 1000)
// }

// function chargePayment() {
//     setTimeout(() => {
//         console.log(`Charging payment`);
//     }, 2000)
// }

// function sendInvoice() {
//     setTimeout(() => {
//         console.log(`Sending invoice to customer`);
//     }, 2000)
// }

// checkInventory();
// createOrder();
// chargePayment();
// sendInvoice();  



function checkInventory(callback) {
    setTimeout(() => {
         console.log(`Checking the inventory`);
            callback()
    }, 2000);
    
 
}

function createOrder(callback) {
    setTimeout(() => {
        console.log(`Creating an order`);
        callback();
    }, 1000)
}

function chargePayment(callback) {
    setTimeout(() => {
        console.log(`Charging payment`);
        callback();
    }, 2000)
}

function sendInvoice() {
    setTimeout(() => {
        console.log(`Sending invoice to customer`);
    }, 2000)
}

checkInventory(() => {
    createOrder(() => {
        chargePayment(() => {
            sendInvoice();
        })
    });
});

console.log('Hello world!');