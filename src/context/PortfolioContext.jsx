import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/initialData';

const PortfolioContext = createContext(null);

const ADMIN_CREDENTIALS = {
  username: 'admin@novastudio.agency',
  password: 'nova2024'
};

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('nova_portfolio_data');
      return saved ? JSON.parse(saved) : initialData;
    } catch {
      return initialData;
    }
  });

  const [inquiries, setInquiries] = useState(() => {
    try {
      const saved = localStorage.getItem('nova_portfolio_inquiries');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [adminUser, setAdminUser] = useState(() => {
    return sessionStorage.getItem('nova_admin_user') || '';
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    const savedAuth = sessionStorage.getItem('nova_admin_auth') === 'true';
    const savedUser = sessionStorage.getItem('nova_admin_user');
    return savedAuth && !!savedUser;
  });

  useEffect(() => {
    try {
      localStorage.setItem('nova_portfolio_data', JSON.stringify(data));
    } catch (err) {
      console.warn('Could not persist portfolio data to localStorage', err);
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem('nova_portfolio_inquiries', JSON.stringify(inquiries));
    } catch (err) {
      console.warn('Could not persist inquiries', err);
    }
  }, [inquiries]);

  // Actions
  const addInquiry = (inquiry) => {
    const newInquiry = {
      ...inquiry,
      id: 'inq-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    setInquiries((prev) => [newInquiry, ...prev]);
    return { success: true };
  };

  const updateInquiryStatus = (id, status) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
  };

  const deleteInquiry = (id) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  };

  const addProject = (project) => {
    const normalizedImage = project.image && project.image.trim() ? project.image.trim() : '/project-placeholder.svg';
    const year = project.year && String(project.year).trim() ? String(project.year).trim() : String(new Date().getFullYear());

    setData((prev) => {
      const nextNum = String(prev.projects.length + 1).padStart(2, '0');
      const newProject = {
        ...project,
        year,
        image: normalizedImage,
        id: 'proj-' + Date.now(),
        index: `${year} / ${nextNum}`
      };

      return {
        ...prev,
        projects: [newProject, ...prev.projects]
      };
    });
  };

  const updateProject = (id, updatedFields) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    }));
  };

  const deleteProject = (id) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id)
    }));
  };

  const loginAdmin = (credentials) => {
    const inputUsername = typeof credentials === 'string'
      ? credentials.trim().toLowerCase()
      : String(credentials?.username || credentials?.email || '').trim().toLowerCase();
    const inputPassword = typeof credentials === 'string'
      ? credentials
      : String(credentials?.password || '');

    const isLegacyLogin =
      (inputUsername === 'admin' || inputUsername === 'nova') &&
      (inputPassword === 'nova2024' || inputPassword === 'admin');

    const isValidAdmin =
      (inputUsername === ADMIN_CREDENTIALS.username && inputPassword === ADMIN_CREDENTIALS.password) ||
      isLegacyLogin;

    if (isValidAdmin) {
      const activeUser = inputUsername === ADMIN_CREDENTIALS.username ? ADMIN_CREDENTIALS.username : 'admin';
      setAdminUser(activeUser);
      setIsAdminAuthenticated(true);
      sessionStorage.setItem('nova_admin_auth', 'true');
      sessionStorage.setItem('nova_admin_user', activeUser);
      return { success: true, user: activeUser };
    }

    return { success: false, error: 'Invalid admin ID or password' };
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    setAdminUser('');
    sessionStorage.removeItem('nova_admin_auth');
    sessionStorage.removeItem('nova_admin_user');
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        inquiries,
        isAdminAuthenticated,
        adminUser,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        addProject,
        updateProject,
        deleteProject,
        loginAdmin,
        logoutAdmin
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
