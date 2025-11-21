
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Route = 'home' | 'agadir' | 'taghazout' | 'tours' | 'about' | 'book' | 'tour-details';

interface RouterContextType {
  route: Route;
  params: Record<string, any>;
  navigate: (route: Route, params?: Record<string, any>) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<Route>('home');
  const [params, setParams] = useState<Record<string, any>>({});

  const navigate = (newRoute: Route, newParams: Record<string, any> = {}) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
