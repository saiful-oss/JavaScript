const takeOrder = (customer, callback) => {
    console.log(`Taking order from ${customer}`);
    callback(customer)
}

const processOrder = (customer, callback) => {
    console.log(`Processing order for ${customer}`);

    setTimeout(() => {
        console.log(`Cooking completed`);
        console.log(`Order for ${customer} ready`);
        callback(customer);
    }, 3000)
}

const completeOrder = (customer) => {
    console.log(`Completed order for ${customer}`);
}

// takeOrder('Customer 1');
// processOrder('Customer 1');
// completeOrder('Customer 1');    

// takeOrder('Customer 1', (customer) => {
//     processOrder(customer, (customer) => {
//         completeOrder(customer)
//     })
// })


takeOrder('Customer-2', (customer) => {
    processOrder(customer, (customer) => {
        completeOrder(customer)
    })
})

// console.log('hello world!');
