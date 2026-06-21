import { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  const API_BASE_URL = 'http://localhost:8000/api';

  // State definitions
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  
  // Auth Session State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('shopez_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Shopping Cart State
  const [cart, setCart] = useState([]);

  // Filters & Searching
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('Popular');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState([]);

  // Order Details
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  // Checkout shipping fields
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    mobile: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [specificRequirements, setSpecificRequirements] = useState('');

  // Admin Panel States
  const [adminStats, setAdminStats] = useState(null);
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminOrders, setAdminOrders] = useState([]);
  const [allAdminOrders, setAllAdminOrders] = useState([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  // Theme Toggling State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('shopez_theme');
    return saved ? saved : 'light';
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('shopez_theme', theme);
  }, [theme]);

  // Cart: Sync with backend database
  const syncCart = async (userId = currentUser?.id) => {
    if (!userId) return;
    try {
      const res = await fetch(`${API_BASE_URL}/cart?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setCart(data);
        }
      }
    } catch (err) {
      console.error('Failed to sync shopping cart:', err);
    }
  };

  // Sync shipping fields upon user login
  useEffect(() => {
    if (currentUser) {
      setTimeout(() => {
        setShippingForm((prev) => ({
          ...prev,
          fullName: currentUser.username || currentUser.name || '',
          email: currentUser.email || ''
        }));
        syncCart(currentUser.id);
      }, 0);
    } else {
      setTimeout(() => {
        setCart([]);
        setOrderHistory([]);
        setAdminStats(null);
        setAdminUsers([]);
        setAdminOrders([]);
        setAllAdminOrders([]);
      }, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  // Fetch catalog products
  const fetchProducts = async (filters = {}) => {
    setLoading(true);
    try {
      const activeSort = filters.sortBy || sortBy;
      const activeCats = filters.category !== undefined ? filters.category : selectedCategories;
      const activeGends = filters.gender !== undefined ? filters.gender : selectedGenders;
      const activeSearch = filters.search !== undefined ? filters.search : searchTerm;

      let url = `${API_BASE_URL}/products?sortBy=${activeSort}`;
      if (activeCats.length > 0) {
        url += `&category=${activeCats.join(',')}`;
      }
      if (activeGends.length > 0) {
        url += `&gender=${activeGends.join(',')}`;
      }
      if (activeSearch) {
        url += `&search=${encodeURIComponent(activeSearch)}`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to load products catalog.');
      const data = await res.json();
      setProducts(data);
      setApiError(null);
    } catch (err) {
      console.error(err);
      setApiError('Unable to connect to backend server. Make sure database & server are online.');
    } finally {
      setLoading(false);
    }
  };

  // Auth: Register
  const register = async (username, email, password, usertype) => {
    try {
      const res = await fetch(`${API_BASE_URL}/users/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password, usertype })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed.');
      return { success: true, message: data.message };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Auth: Login Customer or Admin
  const login = async (email, password, isAdminLogin = false) => {
    try {
      const endpoint = isAdminLogin ? 'admin/login' : 'users/login';
      const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Authentication failed.');

      const sessionUser = isAdminLogin ? data.admin : data.user;
      
      // Standarise fields
      const userObj = {
        id: sessionUser.id,
        username: sessionUser.username || sessionUser.name,
        email: sessionUser.email,
        usertype: sessionUser.usertype || (sessionUser.isAdmin ? 'Admin' : 'Customer'),
        role: sessionUser.role || (sessionUser.isAdmin ? 'admin' : 'customer'),
        isAdmin: sessionUser.isAdmin || false,
        token: sessionUser.token
      };

      setCurrentUser(userObj);
      localStorage.setItem('shopez_user', JSON.stringify(userObj));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Auth: Logout
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('shopez_user');
  };

  // Cart: Add or update item
  const addToCart = async (productId, quantity = 1, size = 'M') => {
    if (!currentUser) {
      return { success: false, error: 'Please log in to add items to your cart.' };
    }
    try {
      const res = await fetch(`${API_BASE_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          productId,
          quantity,
          size
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Cart operation failed.');
      if (data.cart) {
        setCart(data.cart);
      } else {
        await syncCart();
      }
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.message };
    }
  };

  // Cart: Remove specific item
  const removeFromCart = async (cartItemIdOrProductId) => {
    if (!currentUser) return;
    try {
      const res = await fetch(`${API_BASE_URL}/cart?userId=${currentUser.id}&productId=${cartItemIdOrProductId}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.cart) {
        setCart(data.cart);
      } else {
        await syncCart();
      }
    } catch (err) {
      console.error('Failed to remove item from cart:', err);
    }
  };

  // Cart: Calculations
  const getCartTotals = () => {
    let totalMRP = 0;
    let totalDiscount = 0;
    cart.forEach(item => {
      const p = item.product || {};
      totalMRP += (p.price || 0) * item.quantity;
      totalDiscount += ((p.price || 0) * ((p.discount || 0) / 100)) * item.quantity;
    });
    const subtotal = totalMRP - totalDiscount;
    const delivery = subtotal > 999 || subtotal === 0 ? 0 : 99;
    const finalPrice = subtotal + delivery;
    return {
      totalMRP: Math.round(totalMRP),
      totalDiscount: Math.round(totalDiscount),
      delivery,
      finalPrice: Math.round(finalPrice)
    };
  };

  // Order: Submit/Place order
  const placeOrder = async (directProduct = null, directSize = 'M') => {
    if (!currentUser) return { success: false, error: 'Authorization required.' };
    
    const payload = {
      userId: currentUser.id,
      shippingAddress: {
        street: shippingForm.street,
        city: shippingForm.city,
        state: shippingForm.state,
        pincode: shippingForm.pincode,
        mobile: shippingForm.mobile,
        fullName: shippingForm.fullName,
        email: shippingForm.email
      },
      paymentMethod,
      specificRequirements
    };

    if (directProduct) {
      payload.productId = directProduct.id || directProduct._id;
      payload.size = directSize;
    } else {
      payload.items = cart;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to place order.');
      
      setOrderConfirmation(data.order);
      setSpecificRequirements('');
      if (!directProduct) {
        setCart([]); // reset local cart
      }
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false, error: err.message };
    }
  };

  // Orders history
  const fetchOrderHistory = async () => {
    if (!currentUser) return;
    setLoadingHistory(true);
    try {
      const res = await fetch(`${API_BASE_URL}/orders?userId=${currentUser.id}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setOrderHistory(data);
        }
      }
    } catch (err) {
      console.error('Failed to load transaction history:', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  // Cancel Order
  const cancelOrder = async (orderId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await fetchOrderHistory();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed to cancel order:', err);
      return false;
    }
  };

  // Admin dashboard metrics
  const fetchAdminDashboard = async () => {
    if (!currentUser || !currentUser.token) return;
    setLoadingAdmin(true);
    try {
      const res = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setAdminStats(data.stats);
        if (data.recentOrders) {
          setAdminOrders(data.recentOrders);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAdmin(false);
    }
  };

  // Admin list all orders of the people
  const fetchAdminOrdersList = async () => {
    if (!currentUser || !currentUser.token) return;
    try {
      const res = await fetch(`${API_BASE_URL}/orders/admin/all`, {
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setAllAdminOrders(data.orders || []);
      }
    } catch (err) {
      console.error('Failed to fetch admin orders list:', err);
    }
  };

  // Admin update order status
  const updateAdminOrderStatus = async (orderId, status) => {
    if (!currentUser || !currentUser.token) return false;
    try {
      const res = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        await fetchAdminOrdersList();
        await fetchAdminDashboard();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed to update order status:', err);
      return false;
    }
  };

  // Admin list all user accounts
  const fetchAdminUsersList = async () => {
    if (!currentUser || !currentUser.token) return;
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users`, {
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setAdminUsers(data.users || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Promote user to admin
  const promoteUserToAdmin = async (userId) => {
    if (!currentUser || !currentUser.token) return false;
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users/${userId}/promote`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });
      if (res.ok) {
        await fetchAdminUsersList();
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  // Delete user account
  const deleteUserAccount = async (userId) => {
    if (!currentUser || !currentUser.token) return false;
    try {
      const res = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });
      if (res.ok) {
        await fetchAdminUsersList();
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  // Update catalog items (Admin CRUD)
  const createProduct = async (productData) => {
    if (!currentUser || !currentUser.token) return { success: false, error: 'Unauthorized' };
    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify(productData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Product creation failed.');
      await fetchProducts();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const updateProduct = async (id, productData) => {
    if (!currentUser || !currentUser.token) return { success: false, error: 'Unauthorized' };
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify(productData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Product update failed.');
      await fetchProducts();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const deleteProduct = async (id) => {
    if (!currentUser || !currentUser.token) return false;
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${currentUser.token}`
        }
      });
      if (res.ok) {
        await fetchProducts();
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        loading,
        apiError,
        currentUser,
        cart,
        searchTerm,
        setSearchTerm,
        sortBy,
        setSortBy,
        selectedCategories,
        setSelectedCategories,
        selectedGenders,
        setSelectedGenders,
        orderConfirmation,
        setOrderConfirmation,
        orderHistory,
        loadingHistory,
        shippingForm,
        setShippingForm,
        paymentMethod,
        setPaymentMethod,
        specificRequirements,
        setSpecificRequirements,
        adminStats,
        adminUsers,
        adminOrders,
        allAdminOrders,
        loadingAdmin,

        fetchProducts,
        register,
        login,
        logout,
        syncCart,
        addToCart,
        removeFromCart,
        getCartTotals,
        placeOrder,
        fetchOrderHistory,
        cancelOrder,
        
        fetchAdminDashboard,
        fetchAdminOrdersList,
        updateAdminOrderStatus,
        fetchAdminUsersList,
        promoteUserToAdmin,
        deleteUserAccount,
        createProduct,
        updateProduct,
        deleteProduct,
        theme,
        toggleTheme
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
