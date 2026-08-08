import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import { routes, legacyRedirects } from './data/nav';

import Home from './pages/Home/Home';
import Developers from './pages/Developers/Developers';
import Manufacturers from './pages/Manufacturers/Manufacturers';
import Solutions from './pages/Solutions/Solutions';
import Framework from './pages/Framework/Framework';
import Quality from './pages/Quality/Quality';
import Sustainability from './pages/Sustainability/Sustainability';
import Technologies from './pages/Technologies/Technologies';
import Coastal from './pages/Coastal/Coastal';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import SiteMap from './pages/SiteMap/SiteMap';
import NotFound from './pages/NotFound/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={routes.home} element={<Home />} />
        <Route path={routes.developers} element={<Developers />} />
        <Route path={routes.manufacturers} element={<Manufacturers />} />
        <Route path={routes.solutions} element={<Solutions />} />
        <Route path={routes.framework} element={<Framework />} />
        <Route path={routes.quality} element={<Quality />} />
        <Route path={routes.sustainability} element={<Sustainability />} />
        <Route path={routes.technologies} element={<Technologies />} />
        <Route path={routes.coastal} element={<Coastal />} />
        <Route path={routes.about} element={<About />} />
        <Route path={routes.contact} element={<Contact />} />
        <Route path={routes.sitemap} element={<SiteMap />} />

        {/* Old .html URLs keep working. */}
        {legacyRedirects.map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
