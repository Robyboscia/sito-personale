// Server only. Bind the mode, credentials and merchant ID to a single deployment.
// All order arguments must originate in the merchant's database.
function requireValid(value) {
  if (!value) throw new Error('PayPal verification failed');
}
function identifier(id) {
  requireValid(typeof id === 'string' && /^[A-Z0-9]{5,32}$/.test(id));
  return id;
}
function amount(order) {
  requireValid(typeof order.id === 'string' && /^[a-zA-Z0-9_-]{1,34}$/.test(order.id));
  requireValid(order.currency === 'EUR' && Number.isSafeInteger(order.total) &&
    order.total > 0 && order.total <= 99999999);
  return {currency_code:'EUR', value:(order.total / 100).toFixed(2)};
}
export function paypalOrders({mode,clientId,secret,merchantId}, transport = fetch) {
  requireValid(['live','sandbox'].includes(mode) && typeof clientId === 'string' &&
    clientId.trim() && typeof secret === 'string' && secret.trim());
  identifier(merchantId);
  const api = mode === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';
  async function send(path,options) {
    const response = await transport(api + path,{...options, redirect:'error',
      signal:AbortSignal.timeout(12000)});
    if (!response.ok) throw new Error('PayPal HTTP ' + response.status);
    return response.json();
  }
  async function request(path,key,data) {
    const auth = await send('/v1/oauth2/token',{method:'POST', headers:{
      Authorization:'Basic ' + btoa(clientId + ':' + secret),
      'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=client_credentials'});
    requireValid(typeof auth.access_token === 'string' && auth.access_token.length);
    const headers = {Authorization:'Bearer ' + auth.access_token};
    if (key) Object.assign(headers,{'PayPal-Request-Id':key,'Content-Type':'application/json',Prefer:'return=representation'});
    return send('/v2/checkout/orders' + path,{headers, method:key?'POST':'GET',
      body:key ? JSON.stringify(data) : undefined});
  }
  function check(order,remote) {
    const expected = amount(order);
    requireValid(remote.id === identifier(order.paypalId) && remote.intent === 'CAPTURE' &&
      remote.purchase_units?.length === 1);
    const unit = remote.purchase_units[0];
    requireValid(unit.custom_id === order.id && unit.payee?.merchant_id === merchantId &&
      unit.amount?.currency_code === expected.currency_code && unit.amount.value === expected.value);
    return unit;
  }
  async function read(order) {
    const remote = await request('/' + identifier(order.paypalId));
    const unit = check(order,remote);
    return {remote,unit};
  }
  async function verify(order) {
    const {remote,unit} = await read(order);
    const captures = unit.payments?.captures;
    requireValid(remote.status === 'COMPLETED' && captures?.length === 1 && !unit.payments?.refunds?.length);
    const capture = captures[0];
    requireValid(capture.status === 'COMPLETED' && capture.final_capture === true &&
      capture.amount?.currency_code === 'EUR' && capture.amount.value === amount(order).value);
    return {orderId:order.id,paypalId:remote.id,transactionId:identifier(capture.id),
      amountCents:order.total,currency:'EUR',mode,merchantId};
  }
  return {
    async create(order) {
      requireValid(!order.paypalId);
      const total = amount(order);
      const remote = await request('', 'new-' + order.id,{intent:'CAPTURE',purchase_units:[
        {custom_id:order.id,invoice_id:order.id,amount:total,payee:{merchant_id:merchantId}}
      ]});
      check({...order,paypalId:remote.id},remote);
      return remote.id;
    },
    verify,
    async capture(order) {
      const {remote} = await read(order);
      if (remote.status !== 'COMPLETED') {
        requireValid(remote.status === 'APPROVED');
        await request('/' + remote.id + '/capture','pay-' + order.id,{});
      }
      return verify(order);
    }
  };
}
