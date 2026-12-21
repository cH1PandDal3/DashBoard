import { useState, useEffect } from 'react';
import { Modal } from '../ui-kit/Modal/Modal';
import { Input } from '../ui-kit/Input/Input';
import { Button } from '../ui-kit/Button/Button';

export const UserModal = ({
  user,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
  onSaveUser,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    first: '',
    last: '',
    email: '',
    phone: '',
    city: '',
    country: '',
  });

  useEffect(() => {
    if (user) {
      setIsEditing(false);
      setFormData({
        first: user.name.first,
        last: user.name.last,
        email: user.email,
        phone: user.phone,
        city: user.location.city,
        country: user.location.country,
      });
    }
  }, [user]);

  if (!user) return null;

  const formattedDate = new Date(user.registered.date).toLocaleDateString('ru-RU');

  const handleSave = (e) => {
    e.preventDefault();
    onSaveUser({
      ...user,
      name: { ...user.name, first: formData.first, last: formData.last },
      email: formData.email,
      phone: formData.phone,
      location: {
        ...user.location,
        city: formData.city,
        country: formData.country,
      },
    });
    setIsEditing(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${user.name.first} ${user.name.last}`}
    >
      {!isEditing ? (
        <div className="user-modal-body">
          <div className="user-modal-main">
            <img
              src={user.picture.large}
              alt={user.name.first}
              className="user-modal-avatar"
            />
            <div className="user-modal-info">
              <p className="user-modal-meta">
                {user.gender === 'female' ? 'Женщина' : 'Мужчина'}, {user.dob.age} лет
              </p>
              <p>📧 {user.email}</p>
              <p>📞 {user.phone}</p>
              <p>📱 {user.cell}</p>
              <p>
                📍 {user.location.street.number} {user.location.street.name},{' '}
                {user.location.city}, {user.location.state}, {user.location.postcode},{' '}
                {user.location.country}
              </p>
              <p>📅 Регистрация: {formattedDate}</p>
            </div>
          </div>

          <div className="user-modal-footer">
            <Button
              variant="secondary"
              onClick={() => onToggleFavorite(user.id)}
            >
              {isFavorite ? '★ В избранном' : '☆ Добавить в избранное'}
            </Button>
            <Button variant="secondary" onClick={() => setIsEditing(true)}>
              Редактировать
            </Button>
            <Button variant="primary" onClick={onClose}>
              Закрыть
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} className="user-modal-edit-form">
          <Input
            label="Имя"
            value={formData.first}
            onChange={(e) => setFormData({ ...formData, first: e.target.value })}
            required
          />
          <Input
            label="Фамилия"
            value={formData.last}
            onChange={(e) => setFormData({ ...formData, last: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <Input
            label="Телефон"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
          <Input
            label="Страна"
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            required
          />
          <Input
            label="Город"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            required
          />
          <div className="user-modal-footer">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsEditing(false)}
            >
              Отмена
            </Button>
            <Button type="submit" variant="primary">
              Сохранить
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
