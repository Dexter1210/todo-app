import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    isAuthenticated: true,
  }),
}));

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('PrivateRoute Component', () => {
  test('renders children when user is authenticated', () => {
    renderWithRouter(
      <PrivateRoute>
        <div>Protected Content</div>
      </PrivateRoute>
    );
    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });
});
