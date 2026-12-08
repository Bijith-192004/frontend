import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Menu() {
  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/foods');
        setFoods(Array.isArray(res.data) ? res.data : []);
        setError('');
      } catch (err) {
        console.error('Error fetching menus:', err);
        setError('Could not load menus from database.');
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  const handleBookNow = (foodItem) => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    navigate('/booking', { state: { food: foodItem } });
  };

  const filteredFoods =
    selectedCategory === 'All'
      ? foods
      : foods.filter((item) => item.category === selectedCategory);

  if (loading) {
    return (
      <div className="page-shell" style={{ textAlign: 'center', paddingTop: '80px' }}>
        <p className="page-subtitle">Curating our catering menus...</p>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="page-header">
        <span className="page-eyebrow">Weddings • Celebrations • Banquets</span>
        <h2 className="page-title">Our Catering Menus</h2>
        <p className="page-subtitle">
          Freshly prepared South Indian feasts tailored to your guest count and occasion.
        </p>
      </div>

      <div className="filter-bar">
        {['All', 'Vegetarian', 'Non-Vegetarian'].map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {error && <div className="alert-error">{error}</div>}

      {filteredFoods.length === 0 && !error ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          No menu items available under this filter.
        </p>
      ) : (
        <div className="menu-grid">
          {filteredFoods.map((item) => {
            const isVeg = item.category === 'Vegetarian';
            return (
              <article key={item._id} className="menu-card">
                <div>
                  {item.image && (
                    <div className="menu-img-wrap">
                      <img src={item.image} alt={item.name} className="menu-img" />
                    </div>
                  )}

                  <div className="menu-body">
                    <div className="badge-row">
                      {item.category && (
                        <span
                          className={`category-badge ${
                            isVeg ? 'category-veg' : 'category-nonveg'
                          }`}
                        >
                          {item.category}
                        </span>
                      )}
                    </div>

                    <h3 className="menu-title">{item.name}</h3>
                    <p className="menu-desc">{item.description}</p>
                  </div>
                </div>

                <div className="menu-footer">
                  <div className="price-tag">
                    ₹{Number(item.price || 0).toLocaleString()} <span>/ plate</span>
                  </div>
                  <button
                    type="button"
                    className="btn-book"
                    onClick={() => handleBookNow(item)}
                  >
                    Book Now
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}