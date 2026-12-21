import { useUserDashboard } from './hooks/UserDashboard';
import { DashboardFilters } from './components/DashboardFilters';
import { UserTable } from './components/UserTable';
import { UserModal } from './components/UserModal';
import { Pagination } from './ui-kit/Pagination/Pagination';
import { Button } from './ui-kit/Button/Button';
import './style.css';

export function App() {
  const {
    users,
    totalFound,
    isLoading,
    error,
    reloadUsers,
    activeTab,
    setActiveTab,
    viewMode,
    setViewMode,
    selectedUser,
    setSelectedUser,
    favorites,
    toggleFavorite,
    updateUserLocal,
    draftFilters,
    setDraftFilters,
    applyFilters,
    resetFilters,
    countries,
    currentPage,
    setCurrentPage,
    totalPages,
    itemsPerPage,
    setItemsPerPage,
  } = useUserDashboard();

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">Users</div>

        <nav className="sidebar-nav">
          <button
  type="button"
  className={`sidebar-link ${activeTab === 'all' ? 'active' : ''}`}
  onClick={() => setActiveTab('all')}
>
  Все пользователи
</button>
          <button
            type="button"
            className={`sidebar-link ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            Избранные ({favorites.length})
          </button>
        </nav>

        <div className="sidebar-counter">
          Найдено: <strong>{totalFound}</strong> пользователей
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1>Пользователи</h1>
          <Button variant="secondary" onClick={reloadUsers}>
            ↻ Сбросить
          </Button>
        </header>

        <DashboardFilters
          filters={draftFilters}
          onChange={setDraftFilters}
          onApply={applyFilters}
          onReset={resetFilters}
          countries={countries}
        />

        <div className="dashboard-toolbar">
          <div className="view-switcher">
  <Button
    variant={viewMode === 'cards' ? 'primary' : 'secondary'}
    onClick={() => setViewMode('cards')}
  >
    ⊞ Карточки
  </Button>
  <Button
    variant={viewMode === 'table' ? 'primary' : 'secondary'}
    onClick={() => setViewMode('table')}
  >
    ☰ Таблица
  </Button>
</div>


          <div className="per-page-control">
            <span>Показывать: </span>
            <select
              className="ui-input"
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
            >
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={48}>48</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="state-box">Загрузка пользователей...</div>
        ) : error ? (
          <div className="state-box state-error">
            <p>{error}</p>
            <Button onClick={reloadUsers}>Повторить попытку</Button>
          </div>
        ) : users.length === 0 ? (
          <div className="state-box">Пользователи не найдены</div>
        ) : viewMode === 'cards' ? (
          <div className="users-grid">
            {users.map((user) => {
              const isFav = favorites.includes(user.id);
              return (
                <div
                  key={user.id}
                  className="user-card"
                  onClick={() => setSelectedUser(user)}
                >
                  <button
                    type="button"
                    className={`card-fav-btn ${isFav ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(user.id);
                    }}
                  >
                    {isFav ? '★' : '☆'}
                  </button>

                  <img
                    src={user.picture.large}
                    alt={user.name.first}
                    className="user-card-avatar"
                  />
                  <h3>
                    {user.name.first} {user.name.last}
                  </h3>
                  <p className="user-card-meta">
                    {user.gender === 'female' ? 'Женщина' : 'Мужчина'}, {user.dob.age} лет
                  </p>
                  <p className="user-card-location">
                    {user.location.country}, {user.location.city}
                  </p>
                  <p className="user-card-email">{user.email}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <UserTable
            users={users}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onSelectUser={setSelectedUser}
          />
        )}

        {!isLoading && !error && totalFound > 0 && (
          <div className="dashboard-pagination">
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </main>

      <UserModal
        user={selectedUser}
        isOpen={Boolean(selectedUser)}
        onClose={() => setSelectedUser(null)}
        isFavorite={selectedUser ? favorites.includes(selectedUser.id) : false}
        onToggleFavorite={toggleFavorite}
        onSaveUser={updateUserLocal}
      />
    </div>
  );
}

export default App;
