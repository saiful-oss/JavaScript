console.log('blocking.js file is loaded');

const takeOrder = (customer) => {
    console.log(`Taking order from ${customer}`);
}

const processOrder = (customer) => {
    console.log(`Processing order for ${customer}`);
    // Simulating a blocking operation
    let start = Date.now();
    while(Date.now() - start < 3000) {
        // Blocking for 3 seconds
    }
    console.log(`Order for ${customer} ready`);
}

const completeOrder = (customer) => {
    console.log(`Completing order for ${customer}`);
}

takeOrder('Customer 1');
processOrder('Customer 1');
completeOrder('Customer 1');