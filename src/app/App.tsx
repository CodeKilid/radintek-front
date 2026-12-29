import { MainLayout } from './layout/MainLayout'
import { HomePage } from '../features/home/pages/HomePage'
import { ProductsPage } from '../features/projects/pages/ProductsPage'

export default function App() {
  const { pathname } = window.location
  const isProductsPage = pathname === '/products' || pathname === '/products/'
  return <MainLayout page={isProductsPage ? ProductsPage : HomePage} isHome={!isProductsPage} />
}
