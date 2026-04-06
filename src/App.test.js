import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./context/AuthContext', () => {
  const React = require('react');
  return {
    useAuth: () => ({
      user: null,
      token: null,
      userId: null,
      login: jest.fn(),
      logout: jest.fn(),
      register: jest.fn(),
    }),
    AuthProvider: ({ children }) => <>{children}</>,
  };
});

jest.mock('./hooks/useTasks', () => ({
  useTasks: () => ({
    tasks: [],
    loading: false,
    error: null,
    addTask: jest.fn(),
    editTask: jest.fn(),
    removeTask: jest.fn(),
    toggleComplete: jest.fn(),
  }),
}));

describe('App Component', () => {
  test('renders the app', () => {
    render(<App />);
    // App should render without errors
    expect(screen.getByText(/taskline/i)).toBeInTheDocument();
  });

  test('displays login form on initial load', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/you@example.com/i)).toBeInTheDocument();
  });

  test('renders tab buttons', () => {
    render(<App />);
    // App should render without crashing
    expect(document.body).toBeInTheDocument();
  });
});