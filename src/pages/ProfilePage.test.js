import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import ProfilePage from './ProfilePage';
import { getUser, updateUser, deleteUser } from '../api/client';

// ✅ Mock the entire module — jest.mock is hoisted so this runs before imports
jest.mock('../api/client');

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    userId: 1,
    logout: jest.fn(),
  }),
}));

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      {component}
    </BrowserRouter>
  );
};

describe('ProfilePage Component', () => {
  // ✅ Set up return values before each test
  beforeEach(() => {
    getUser.mockResolvedValue({
      data: { id: 1, name: 'Test User', email: 'test@example.com' },
    });
    updateUser.mockResolvedValue({ data: { id: 1 } });
    deleteUser.mockResolvedValue({});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders profile page', async () => {
    renderWithRouter(<ProfilePage />);
    expect(document.body).toBeInTheDocument();
    await waitFor(() => {
      expect(getUser).toHaveBeenCalledWith(1);
    });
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