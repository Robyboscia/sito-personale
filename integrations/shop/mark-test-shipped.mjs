import {openOrderStore} from './order-store.mjs';

const [id] = process.argv.slice(2);
const path = process.env.SHOP_TEST_DB;
if (!path || !id || process.argv.length !== 3 ||
    !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id)) {
 throw new Error('Usage: set SHOP_TEST_DB and pass the test order UUID');
}
const store = openOrderStore(path);
try {
 const {fulfillment} = store.markShipped(id);
 console.log(fulfillment);
} finally {
 store.close();
}
