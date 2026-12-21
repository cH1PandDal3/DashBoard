import { Input } from '../ui-kit/Input/Input';
import { Button } from '../ui-kit/Button/Button';

export const DashboardFilters = ({
  filters,
  onChange,
  onApply,
  onReset,
  countries,
}) => {
  const handleFieldChange = (field, value) => {
    onChange((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply();
  };

  return (
    <form className="filters-bar" onSubmit={handleSubmit}>
      <div className="filters-search">
        <Input
          placeholder="Поиск по имени или email..."
          value={filters.search}
          onChange={(e) => handleFieldChange('search', e.target.value)}
        />
      </div>

      <select
        className="ui-input"
        value={filters.gender}
        onChange={(e) => handleFieldChange('gender', e.target.value)}
      >
        <option value="all">Пол: Любой</option>
        <option value="female">Женский</option>
        <option value="male">Мужской</option>
      </select>

      <select
        className="ui-input"
        value={filters.country}
        onChange={(e) => handleFieldChange('country', e.target.value)}
      >
        <option value="all">Страна: Любая</option>
        {countries.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>

      <select
        className="ui-input"
        value={filters.ageRange}
        onChange={(e) => handleFieldChange('ageRange', e.target.value)}
      >
        <option value="all">Возраст: Любой</option>
        <option value="18-30">18–30 лет</option>
        <option value="31-45">31–45 лет</option>
        <option value="46+">46+ лет</option>
      </select>

      <select
        className="ui-input"
        value={filters.sortOrder}
        onChange={(e) => handleFieldChange('sortOrder', e.target.value)}
      >
        <option value="default">Сортировка: По умолчанию</option>
        <option value="age-asc">Возраст: по возрастанию</option>
        <option value="age-desc">Возраст: по убыванию</option>
      </select>

      <div className="filters-actions">
        <Button type="button" variant="secondary" onClick={onReset}>
          Сбросить
        </Button>
        <Button type="submit" variant="primary">
          Применить
        </Button>
      </div>
    </form>
  );
};
