
const takeOrder = (customer) => {
    console.log(`Taking order from ${customer}`)
}

const processOrder = (customer) => {
    console.log(`Processing order for ${customer}`);

    setTimeout(() => {
        console.log(`Order for ${customer} ready`);
    }, 3000) 
}

const completeOrder = (customer) => {
    console.log(`Completing order for ${customer}`);
}

takeOrder('Customer 1');
processOrder('Customer 1');
completeOrder('Customer 1');