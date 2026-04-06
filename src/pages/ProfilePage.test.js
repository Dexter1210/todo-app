import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import ProfilePage from './ProfilePage';

jest.mock('../api/client', () => ({
  getUser: jest.fn(() => 
    Promise.resolve({ 
      data: { id: 1, name: 'Test User', email: 'test@example.com' } 
    })
  ),
  updateUser: jest.fn(() => Promise.resolve({ data: { id: 1 } })),
  deleteUser: jest.fn(() => Promise.resolve({})),
}));

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    userId: 1,
    logout: jest.fn(),
  }),
}));

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('ProfilePage Component', () => {
  test('renders profile page', () => {
    renderWithRouter(<ProfilePage />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  test('loads and displays user data', async () => {
    renderWithRouter(<ProfilePage />);
    
    await waitFor(() => {
      expect(screen.getByDisplayValue('Test User')).toBeInTheDocument();
    });
    expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument();
  });

  test('allows updating profile', async () => {
    const user = userEvent.setup();
    renderWithRouter(<ProfilePage />);
    
    await waitFor(() => {
      expect(screen.getByDisplayValue('Test User')).toBeInTheDocument();
    });

    const nameInput = screen.getByDisplayValue('Test User');
    await user.clear(nameInput);
    await user.type(nameInput, 'New Name');

    expect(nameInput).toHaveValue('New Name');
  });

  test('renders delete account section', async () => {
    renderWithRouter(<ProfilePage />);
    
    await waitFor(() => {
      expect(screen.getByText(/delete/i)).toBeInTheDocument();
    });
  });
});