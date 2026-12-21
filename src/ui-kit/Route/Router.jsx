import { useState, useEffect } from 'react';

export const Route = ({ path, currentPath, children }) => {
  return currentPath === path ? children : null;
};

export const Link = ({ to, children, onNavigate }) => {
  const handleClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, '', to);
    onNavigate(to);
  };

  return (
    <a href={to} onClick={handleClick} style={{ color: 'var(--accent-color)', marginRight: '15px' }}>
      {children}
    </a>
  );
};

export const useRouter = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const onLocationChange = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', onLocationChange);
    return () => window.removeEventListener('popstate', onLocationChange);
  }, []);

  return { currentPath, navigate: setCurrentPath };
};
