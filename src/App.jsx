import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Enquiry from './pages/Enquiry.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import PaymentCallback from './pages/PaymentCallback.jsx';
import Account from './pages/Account.jsx';
import Orders from './pages/Orders.jsx';
import OrderDetail from './pages/OrderDetail.jsx';
import Invoices from './pages/Invoices.jsx';
import InvoiceDetail from './pages/InvoiceDetail.jsx';
import VendorPortal from './pages/VendorPortal.jsx';
import VendorStock from './pages/vendor/VendorStock.jsx';
import VendorPurchaseOrders from './pages/vendor/VendorPurchaseOrders.jsx';
import InvestorPortal from './pages/InvestorPortal.jsx';
import Admin from './pages/Admin.jsx';
import NotFound from './pages/NotFound.jsx';

import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

import AdminProducts from './pages/admin/AdminProducts.jsx';
import AdminEnquiries from './pages/admin/AdminEnquiries.jsx';
import AdminVendors from './pages/admin/AdminVendors.jsx';
import AdminTrust from './pages/admin/AdminTrust.jsx';
import AdminBank from './pages/admin/AdminBank.jsx';
import AdminPurchaseOrders from './pages/admin/AdminPurchaseOrders.jsx';
import AdminSales from './pages/admin/AdminSales.jsx';
import AdminCampaigns from './pages/admin/AdminCampaigns.jsx';
import AdminPush from './pages/admin/AdminPush.jsx';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
<Route path="/starlink" element={<Navigate to="/services/starlink-connectivity" replace />} />
<Route path="/solar" element={<Navigate to="/services/solar-installation" replace />} />
<Route path="/entra-id" element={<Navigate to="/services/entra-id" replace />} />
<Route path="/intune" element={<Navigate to="/services/intune" replace />} />
<Route path="/papercut" element={<Navigate to="/services/papercut" replace />} />
<Route path="/datara" element={<Navigate to="/services/datara" replace />} />
<Route path="/fionaai" element={<Navigate to="/services/fionaai" replace />} />
<Route path="/equipment" element={<Navigate to="/services/equipment" replace />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
<Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/payment/callback" element={<PaymentCallback />} />

            <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
            <Route path="/orders/:id" element={<ProtectedRoute><OrderDetail /></ProtectedRoute>} />
            <Route path="/invoices" element={<ProtectedRoute><Invoices /></ProtectedRoute>} />
            <Route path="/invoices/:id" element={<ProtectedRoute><InvoiceDetail /></ProtectedRoute>} />
            <Route path="/vendor" element={<ProtectedRoute roles={['vendor', 'supplier']}><VendorPortal /></ProtectedRoute>} />
            <Route path="/vendor/stock" element={<ProtectedRoute roles={['vendor', 'supplier']}><VendorStock /></ProtectedRoute>} />
            <Route path="/vendor/purchase-orders" element={<ProtectedRoute roles={['vendor', 'supplier']}><VendorPurchaseOrders /></ProtectedRoute>} />
            <Route path="/investor" element={<ProtectedRoute roles={['investor']}><InvestorPortal /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={['staff', 'admin']}><Admin /></ProtectedRoute>} />
            <Route path="/admin/products" element={<ProtectedRoute roles={['staff', 'admin']}><AdminProducts /></ProtectedRoute>} />
            <Route path="/admin/enquiries" element={<ProtectedRoute roles={['staff', 'admin']}><AdminEnquiries /></ProtectedRoute>} />
            <Route path="/admin/vendors" element={<ProtectedRoute roles={['staff', 'admin']}><AdminVendors /></ProtectedRoute>} />
            <Route path="/admin/trust" element={<ProtectedRoute roles={['staff', 'admin']}><AdminTrust /></ProtectedRoute>} />
            <Route path="/admin/bank" element={<ProtectedRoute roles={['staff', 'admin']}><AdminBank /></ProtectedRoute>} />
            <Route path="/admin/purchase-orders" element={<ProtectedRoute roles={['staff', 'admin']}><AdminPurchaseOrders /></ProtectedRoute>} />
            <Route path="/admin/sales" element={<ProtectedRoute roles={['staff', 'admin']}><AdminSales /></ProtectedRoute>} />
            <Route path="/admin/campaigns" element={<ProtectedRoute roles={['staff', 'admin']}><AdminCampaigns /></ProtectedRoute>} />
            <Route path="/admin/settings/push" element={<ProtectedRoute roles={['staff', 'admin']}><AdminPush /></ProtectedRoute>} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}
