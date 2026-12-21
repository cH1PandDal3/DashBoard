export const UserTable = ({ users, favorites, onToggleFavorite, onSelectUser }) => {
  return (
    <div className="user-table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>Пользователь</th>
            <th>Пол</th>
            <th>Возраст</th>
            <th>Страна / Город</th>
            <th>Email</th>
            <th>Телефон</th>
            <th>Избранное</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const isFav = favorites.includes(user.id);
            return (
              <tr key={user.id} onClick={() => onSelectUser(user)}>
                <td className="user-table-name">
                  <img src={user.picture.thumbnail} alt={user.name.first} />
                  <span>
                    {user.name.first} {user.name.last}
                  </span>
                </td>
                <td>{user.gender === 'female' ? 'Женщина' : 'Мужчина'}</td>
                <td>{user.dob.age}</td>
                <td>
                  {user.location.country}, {user.location.city}
                </td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className={`fav-star-btn ${isFav ? 'active' : ''}`}
                    onClick={() => onToggleFavorite(user.id)}
                  >
                    {isFav ? '★' : '☆'}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
