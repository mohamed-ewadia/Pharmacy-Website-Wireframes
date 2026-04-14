import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { KnowledgeHub } from './pages/KnowledgeHub';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { DrugDetail } from './pages/DrugDetail';
import { FAQ } from './pages/FAQ';
import { Presentation } from './pages/Presentation';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'products', Component: Products },
      { path: 'product/:id', Component: DrugDetail },
      { path: 'knowledge-hub', Component: KnowledgeHub },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: 'faq', Component: FAQ }
    ]
  },
  {
    path: '/presentation',
    Component: Presentation
  }
], {
  basename: '/Pharmacy-Website-Wireframes'
});