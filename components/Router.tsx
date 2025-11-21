
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Route = 'home' | 'agadir' | 'taghazout' | 'tours' | 'about' | 'book' | 'tour-details';

interface RouterContextType {
  route: Route;
  params: Record<string, any>;
  navigate: (route: Route, params?: Record<string, any>) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Helper to parse URL
  const getRouteFromUrl = (): { route: Route; params: Record<string, any> } => {
    const path = window.location.pathname;
    const searchParams = new URLSearchParams(window.location.search);
    const queryParams: Record<string, any> = {};
    searchParams.forEach((value, key) => {
      queryParams[key] = value;
    });

    if (path === '/' || path === '/index.html') return { route: 'home', params: queryParams };
    if (path === '/agadir') return { route: 'agadir', params: queryParams };
    if (path === '/taghazout') return { route: 'taghazout', params: queryParams };
    if (path === '/tours') return { route: 'tours', params: queryParams };
    if (path === '/about') return { route: 'about', params: queryParams };
    if (path === '/book') return { route: 'book', params: queryParams };

    // Handle tour details /tour/:id
    const tourMatch = path.match(/^\/tour\/(\d+)$/);
    if (tourMatch) {
      return { route: 'tour-details', params: { ...queryParams, id: tourMatch[1] } };
    }

    return { route: 'home', params: queryParams };
  };

  const [route, setRoute] = useState<Route>(getRouteFromUrl().route);
  const [params, setParams] = useState<Record<string, any>>(getRouteFromUrl().params);

  useEffect(() => {
    const handlePopState = () => {
      const { route: newRoute, params: newParams } = getRouteFromUrl();
      setRoute(newRoute);
      setParams(newParams);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (newRoute: Route, newParams: Record<string, any> = {}) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let url = '/';
    switch (newRoute) {
      case 'home': url = '/'; break;
      case 'agadir': url = '/agadir'; break;
      case 'taghazout': url = '/taghazout'; break;
      case 'tours': url = '/tours'; break;
      case 'about': url = '/about'; break;
      case 'book': url = '/book'; break;
      case 'tour-details':
        if (newParams.id) url = `/tour/${newParams.id}`;
        break;
    }

    // Append query params if any (excluding id for tour-details as it's in path)
    const searchParams = new URLSearchParams();
    Object.entries(newParams).forEach(([key, value]) => {
      if (newRoute === 'tour-details' && key === 'id') return;
      searchParams.set(key, String(value));
    });
    const queryString = searchParams.toString();
    if (queryString) url += `?${queryString}`;

    window.history.pushState({}, '', url);
    setRoute(newRoute);
    setParams(newParams);
  };

  return (
    <RouterContext.Provider value={{ route, params, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (context === undefined) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};
