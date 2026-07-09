import { Routes, Route } from 'react-router-dom'
import './index.css'
import Layout from './layouts/Layout'
import AdminRoute from './components/AdminRoute'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminProductsPage from './pages/admin/AdminProductsPage'
import AdminOrdersPage from './pages/admin/AdminOrdersPage'

// Core pages
import HomePage           from './pages/HomePage'
import ShopPage           from './pages/ShopPage'
import ProductPage        from './pages/ProductPage'
import CartPage           from './pages/CartPage'
import WorldPage          from './pages/WorldPage'
import AtelierPage        from './pages/AtelierPage'
import ContactPage        from './pages/ContactPage'

// Collection
import NewArrivalsPage    from './pages/NewArrivalsPage'
import ArchivePage        from './pages/ArchivePage'
import LimitedEditionPage from './pages/LimitedEditionPage'
import SeasonalDropPage   from './pages/SeasonalDropPage'

// Brand
import SustainabilityPage from './pages/SustainabilityPage'
import PressPage          from './pages/PressPage'

// Client
import AccountPage           from './pages/AccountPage'
import AccountAddressesPage  from './pages/AccountAddressesPage'
import AccountSettingsPage   from './pages/AccountSettingsPage'
import OrderHistoryPage      from './pages/OrderHistoryPage'
import SizingGuidePage       from './pages/SizingGuidePage'
import GiftCardsPage         from './pages/GiftCardsPage'

// Search
import SearchPage         from './pages/SearchPage'

// Auth & Wishlist
import LoginPage          from './pages/LoginPage'
import WishlistPage       from './pages/WishlistPage'

// Checkout
import CheckoutPage       from './pages/CheckoutPage'

// Support
import ShippingPage       from './pages/ShippingPage'
import FaqPage            from './pages/FaqPage'
import AuthenticityPage   from './pages/AuthenticityPage'

// Legal
import PrivacyPage        from './pages/PrivacyPage'
import TermsPage          from './pages/TermsPage'
import CookiesPage        from './pages/CookiesPage'

// 404
import NotFoundPage       from './pages/NotFoundPage'

function CustomerRoutes() {
  return (
    <Layout>
      <Routes>
        {/* Core */}
        <Route path="/"                        element={<HomePage />} />
        <Route path="/shop"                    element={<ShopPage />} />
        <Route path="/product/:id"             element={<ProductPage />} />
        <Route path="/cart"                    element={<CartPage />} />
        <Route path="/world"                   element={<WorldPage />} />
        <Route path="/atelier"                 element={<AtelierPage />} />
        <Route path="/contact"                 element={<ContactPage />} />

        {/* Collection */}
        <Route path="/shop/new-arrivals"       element={<NewArrivalsPage />} />
        <Route path="/shop/archive"            element={<ArchivePage />} />
        <Route path="/shop/limited-edition"    element={<LimitedEditionPage />} />
        <Route path="/shop/seasonal"           element={<SeasonalDropPage />} />

        {/* Brand */}
        <Route path="/sustainability"          element={<SustainabilityPage />} />
        <Route path="/press"                   element={<PressPage />} />

        {/* Client */}
        <Route path="/account"                 element={<AccountPage />} />
        <Route path="/account/orders"          element={<OrderHistoryPage />} />
        <Route path="/account/addresses"       element={<AccountAddressesPage />} />
        <Route path="/account/settings"        element={<AccountSettingsPage />} />
        <Route path="/sizing"                  element={<SizingGuidePage />} />
        <Route path="/gift-cards"              element={<GiftCardsPage />} />

        {/* Search */}
        <Route path="/search"                  element={<SearchPage />} />

        {/* Auth & Wishlist */}
        <Route path="/login"                   element={<LoginPage />} />
        <Route path="/wishlist"                element={<WishlistPage />} />

        {/* Checkout */}
        <Route path="/checkout"                element={<CheckoutPage />} />

        {/* Support */}
        <Route path="/shipping"                element={<ShippingPage />} />
        <Route path="/faq"                     element={<FaqPage />} />
        <Route path="/authenticity"            element={<AuthenticityPage />} />

        {/* Legal */}
        <Route path="/privacy"                 element={<PrivacyPage />} />
        <Route path="/terms"                   element={<TermsPage />} />
        <Route path="/cookies"                 element={<CookiesPage />} />

        {/* 404 */}
        <Route path="*"                        element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Admin — own layout, no site nav */}
      <Route
        path="/admin/*"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index           element={<AdminDashboardPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="orders"   element={<AdminOrdersPage />} />
      </Route>

      {/* Customer site */}
      <Route path="/*" element={<CustomerRoutes />} />
    </Routes>
  )
}
