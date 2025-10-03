const Header = ({ currentUser, lowStockItems }) => (
  <header className="header-section">
    <div className="flex justify-between items-center">
      <div className="flex flex-col">
        <h1 className="welcome-text">Welcome back, {currentUser.username}</h1>
        <div className="flex justify-end">
            <p className="text-sm text-gray-500 dark:text-gray-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>
      <div className="header-actions">
        <button className="notification-button">
          <Bell size={20} />
          {lowStockItems.length > 0 && (
            <span className="notification-badge">{lowStockItems.length}</span>
          )}
        </button>
        <div className="profile-section">
          <div className="avatar">{currentUser.username.charAt(0).toUpperCase()}</div>
          <div className="profile-info">
            <h3>{currentUser.username}</h3>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </div>
  </header>
);