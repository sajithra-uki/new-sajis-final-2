import express from 'express';
import { readData, writeData } from '../utils/fileHandler.js';
import { authenticateToken, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all sellers (Public - for customer browsing)
router.get('/', (req, res) => {
  try {
    const users = readData('users.json');
    const sellers = users
      .filter(u => u.role === 'seller' && u.approved && u.isActive)
      .map(({ password, ...seller }) => seller);

    res.json({ 
      success: true, 
      count: sellers.length,
      sellers 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get pending sellers (Admin only)
router.get('/pending', authenticateToken, isAdmin, (req, res) => {
  try {
    const users = readData('users.json');
    const pendingSellers = users
      .filter(u => u.role === 'seller' && !u.approved)
      .map(({ password, ...seller }) => seller);

    res.json({ 
      success: true, 
      count: pendingSellers.length,
      sellers: pendingSellers 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Approve seller (Admin only)
router.patch('/:id/approve', authenticateToken, isAdmin, (req, res) => {
  try {
    const users = readData('users.json');
    const sellerIndex = users.findIndex(
      u => u.id === req.params.id && u.role === 'seller'
    );

    if (sellerIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Seller not found' 
      });
    }

    users[sellerIndex].approved = true;
    writeData('users.json', users);

    const { password, ...seller } = users[sellerIndex];

    res.json({ 
      success: true, 
      message: 'Seller approved successfully',
      seller 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Reject/Revoke seller approval (Admin only)
router.patch('/:id/revoke', authenticateToken, isAdmin, (req, res) => {
  try {
    const users = readData('users.json');
    const sellerIndex = users.findIndex(
      u => u.id === req.params.id && u.role === 'seller'
    );

    if (sellerIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Seller not found' 
      });
    }

    users[sellerIndex].approved = false;
    writeData('users.json', users);

    const { password, ...seller } = users[sellerIndex];

    res.json({ 
      success: true, 
      message: 'Seller approval revoked',
      seller 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get seller dashboard stats (Seller only)
router.get('/dashboard/stats', authenticateToken, (req, res) => {
  try {
    if (req.user.role !== 'seller') {
      return res.status(403).json({ 
        success: false, 
        message: 'Seller access required' 
      });
    }

    const products = readData('products.json');
    const orders = readData('orders.json');

    const sellerProducts = products.filter(p => p.sellerId === req.user.id);
    
    // Get orders containing seller's products
    const sellerOrders = orders.filter(o => 
      o.items.some(item => item.sellerId === req.user.id)
    );

    // Calculate revenue from seller's products
    const revenue = sellerOrders.reduce((sum, order) => {
      const sellerItems = order.items.filter(item => item.sellerId === req.user.id);
      return sum + sellerItems.reduce((itemSum, item) => itemSum + item.subtotal, 0);
    }, 0);

    const stats = {
      totalProducts: sellerProducts.length,
      totalOrders: sellerOrders.length,
      totalRevenue: revenue,
      averageRating: 4.5, // Placeholder
      lowStockProducts: sellerProducts.filter(p => p.stock < 10).length,
      pendingOrders: sellerOrders.filter(o => o.status === 'pending').length,
      completedOrders: sellerOrders.filter(o => o.status === 'delivered').length
    };

    res.json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get seller profile
router.get('/:id', (req, res) => {
  try {
    const users = readData('users.json');
    const seller = users.find(
      u => u.id === req.params.id && u.role === 'seller' && u.approved
    );

    if (!seller) {
      return res.status(404).json({ 
        success: false, 
        message: 'Seller not found' 
      });
    }

    const { password, ...sellerWithoutPassword } = seller;
    
    // Get seller's products
    const products = readData('products.json');
    const sellerProducts = products.filter(p => p.sellerId === seller.id);

    res.json({ 
      success: true, 
      seller: {
        ...sellerWithoutPassword,
        totalProducts: sellerProducts.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
