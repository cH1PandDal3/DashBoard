const BASE_URL = 'https://randomuser.me/api/';
const FIXED_SEED = 'dashboard-100-users';

export async function fetchUsers(count = 100) {
  const params = new URLSearchParams({
    results: String(count),
    seed: FIXED_SEED,
    inc: 'login,name,gender,email,phone,cell,location,picture,dob,registered,nat',
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Ошибка сети при загрузке пользователей');
  }

  const data = await response.json();
  if (data.error) {
    throw new Error(data.error);
  }

  return data.results.map((user) => ({
    ...user,
    id: user.login.uuid,
  }));
}
