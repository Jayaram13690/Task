import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (error) {
        setError(error.message);
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <header>
        <div className="container">
          <h1>User Directory</h1>
          <p>Connect with our community members</p>
        </div>
      </header>

      {/* Main Content */}
      <main>

        {/* Search Bar */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by name, email, or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-line" style={{ width: '75%' }}></div>
                <div className="skeleton-line"></div>
                <div className="skeleton-line" style={{ width: '66%' }}></div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="error-container">
            <h3>Error Loading Data</h3>
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="retry-button"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredUsers.length === 0 && (
          <div className="empty-state">
            <p>No users found matching your search.</p>
          </div>
        )}

        {/* Users Grid */}
        {!loading && !error && filteredUsers.length > 0 && (
          <>
            <div className="user-counter">
              Showing <strong>{filteredUsers.length}</strong> of{' '}
              <strong>{users.length}</strong> users
            </div>

            <div className="users-grid">
              {filteredUsers.map(user => (
                <div key={user.id} className="user-card">
                  {/* User Header with Avatar */}
                  <div className="user-header">
                    <div className="avatar">
                      {user.name.charAt(0)}
                    </div>
                    <div className="user-info">
                      <h2 className="user-name">{user.name}</h2>
                      <p className="user-username">@{user.username}</p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="divider"></div>

                  {/* User Details */}
                  <div className="user-details">
                    <div className="detail-item">
                      <span className="detail-label">Email</span>
                      <a
                        href={`mailto:${user.email}`}
                        className="detail-link"
                      >
                        {user.email}
                      </a>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">Phone</span>
                      <a
                        href={`tel:${user.phone}`}
                        className="detail-link"
                      >
                        {user.phone}
                      </a>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">Website</span>
                      <a
                        href={`https://${user.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="detail-link"
                      >
                        {user.website}
                      </a>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">Company</span>
                      <span className="detail-value">{user.company.name}</span>
                    </div>

                    <div className="detail-item">
                      <span className="detail-label">Location</span>
                      <span className="detail-value">
                        {user.address.city}, {user.address.zipcode}
                      </span>
                    </div>
                  </div>

                  {/* Location Badge */}
                  <div className="location-section">
                    <span className="location-badge">
                      📍 {user.address.city}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
