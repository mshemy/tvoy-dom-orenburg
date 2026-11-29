// Дымовой тест REST API. Запуск: сервер должен работать, затем `npm run test:api`
const BASE = process.env.API_URL || 'http://localhost:3001/api';
let failed = 0;

const call = async (method, path, { token, body } = {}) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty */
  }
  return { status: res.status, data };
};

const check = (name, cond, extra = '') => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${cond ? '' : '  ' + extra}`);
  if (!cond) failed++;
};

const newProperty = {
  title: 'Тестовая квартира, ул. Чкалова, 1',
  type: 'apartment',
  typeLabel: 'Квартира',
  dealType: 'Покупка',
  price: 5000000,
  area: 50,
  rooms: 2,
  floor: 3,
  totalFloors: 9,
  district: 'Ленинский',
  address: 'ул. Чкалова, 1',
  description: 'Тест'
};

const run = async () => {
  const health = await call('GET', '/health');
  check('health', health.status === 200);

  const list = await call('GET', '/properties');
  check('GET /properties (публично)', list.status === 200 && list.data.length > 0);

  const badLogin = await call('POST', '/auth/login', {
    body: { email: 'client@tvoydom56.ru', password: 'wrong', role: 'user' }
  });
  check('вход с неверным паролем → 401', badLogin.status === 401);

  const wrongRole = await call('POST', '/auth/login', {
    body: { email: 'client@tvoydom56.ru', password: 'password123', role: 'realtor' }
  });
  check('вход с неверной ролью → 401', wrongRole.status === 401);

  const client = await call('POST', '/auth/login', {
    body: { email: 'client@tvoydom56.ru', password: 'password123', role: 'user' }
  });
  check('вход клиента', client.status === 200 && !!client.data.token);
  check('пароль не возвращается клиенту', client.data?.user && !('password' in client.data.user));

  const realtor = await call('POST', '/auth/login', {
    body: { email: 'realtor@tvoydom56.ru', password: 'password123', role: 'realtor' }
  });
  check('вход риелтора', realtor.status === 200 && !!realtor.data.token);

  const ct = client.data.token;
  const rt = realtor.data.token;

  const anon = await call('POST', '/properties', { body: newProperty });
  check('создание объекта без токена → 401', anon.status === 401);

  const asUser = await call('POST', '/properties', { token: ct, body: newProperty });
  check('создание объекта клиентом → 403', asUser.status === 403);

  const invalid = await call('POST', '/properties', { token: rt, body: { title: '' } });
  check('невалидный объект → 400', invalid.status === 400);

  const created = await call('POST', '/properties', { token: rt, body: newProperty });
  check('создание объекта риелтором → 201', created.status === 201, JSON.stringify(created.data));
  const id = created.data?.id;

  const delByUser = await call('DELETE', `/properties/${id}`, { token: ct });
  check('удаление клиентом → 403', delByUser.status === 403);

  const statusByUser = await call('PATCH', `/properties/${id}/status`, {
    token: ct,
    body: { status: 'sold' }
  });
  check('смена статуса клиентом → 403', statusByUser.status === 403);

  const statusOk = await call('PATCH', `/properties/${id}/status`, {
    token: rt,
    body: { status: 'sold' }
  });
  check('смена статуса риелтором', statusOk.status === 200 && statusOk.data.status === 'sold');

  const reqGuest = await call('GET', '/requests');
  check('список заявок без токена → 401', reqGuest.status === 401);

  const reqClient = await call('GET', '/requests', { token: ct });
  check('клиент видит только свои заявки', reqClient.status === 200 && reqClient.data.every((r) => r.userId === 'user-1'));

  const reqRealtor = await call('GET', '/requests', { token: rt });
  check('риелтор видит все заявки', reqRealtor.status === 200 && reqRealtor.data.length >= reqClient.data.length);

  const createdReq = await call('POST', '/requests', {
    token: ct,
    body: {
      propertyId: id,
      clientName: 'Тест',
      clientPhone: '+7 900 000-00-00',
      preferredDate: '2026-12-01',
      preferredTime: '12:00'
    }
  });
  check('заявка на просмотр → 201', createdReq.status === 201);

  const confirmByUser = await call('PATCH', `/requests/${createdReq.data?.id}/status`, {
    token: ct,
    body: { status: 'confirmed' }
  });
  check('клиент не может подтвердить заявку → 403', confirmByUser.status === 403);

  const cancelByUser = await call('PATCH', `/requests/${createdReq.data?.id}/status`, {
    token: ct,
    body: { status: 'cancelled' }
  });
  check('клиент может отменить свою заявку', cancelByUser.status === 200);

  const delOk = await call('DELETE', `/properties/${id}`, { token: rt });
  check('удаление риелтором', delOk.status === 200);

  const gone = await call('GET', `/properties/${id}`);
  check('объект удалён → 404', gone.status === 404);

  const badToken = await call('GET', '/auth/me', { token: 'garbage' });
  check('невалидный JWT → 401', badToken.status === 401);

  console.log(failed === 0 ? '\nВсе проверки пройдены' : `\nПровалено проверок: ${failed}`);
  process.exit(failed === 0 ? 0 : 1);
};

run().catch((e) => {
  console.error('Сервер недоступен или ошибка теста:', e.message);
  process.exit(1);
});
