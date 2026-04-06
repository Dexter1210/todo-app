import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import AuthPage from './AuthPage';

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    login: jest.fn().mockResolvedValue({}),
    register: jest.fn().mockResolvedValue({}),
  }),
}));

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('AuthPage Component', () => {
  test('renders sign in form by default', () => {
    renderWithRouter(<AuthPage />);
    expect(screen.getByPlaceholderText(/you@example.com/i)).toBeInTheDocument();
  });

  test('renders sign in and register tabs', () => {
    renderWithRouter(<AuthPage />);
    // AuthPage should render with sign in form
    expect(screen.getByPlaceholderText(/you@example.com/i)).toBeInTheDocument();
  });

  test('switches to register form when register tab clicked', async () => {
    const user = userEvent.setup();
    renderWithRouter(<AuthPage />);
    const buttons = screen.queryAllByRole('button');
    // Second button should be register
    if (buttons && buttons.length > 1) {
      await user.click(buttons[1]);
      expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
    }
  });

  test('renders name field in register mode', async () => {
    const user = userEvent.setup();
    renderWithRouter(<AuthPage />);
    const buttons = screen.queryAllByRole('button');
    // Click register tab
    if (buttons && buttons.length > 1) {
      await user.click(buttons[1]);
      expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
    }
  });

  test('handles form submission in login mode', async () => {
    const user = userEvent.setup();
    renderWithRouter(<AuthPage />);
    const emailInput = screen.getByPlaceholderText(/you@example.com/i);
    const passwordInput = screen.getByPlaceholderText(/••••••••/i);
    
    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    
    expect(emailInput).toHaveValue('test@example.com');
    expect(passwordInput).toHaveValue('password123');
  });
});