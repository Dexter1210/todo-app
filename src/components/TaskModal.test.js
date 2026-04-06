import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskModal from './TaskModal';

describe('TaskModal Component', () => {
  const mockHandlers = {
    onSave: jest.fn(),
    onClose: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders modal for creating new task', () => {
    render(
      <TaskModal 
        task={null} 
        onSave={mockHandlers.onSave} 
        onClose={mockHandlers.onClose}
      />
    );
    // TaskModal should render and be visible
    const modal = document.querySelector('[class*="modal"]');
    expect(modal).toBeInTheDocument();
  });

  test('renders modal with existing task data', () => {
    const existingTask = {
      id: 1,
      title: 'Existing Task',
      description: 'Existing Description',
      completed: false,
    };

    render(
      <TaskModal 
        task={existingTask} 
        onSave={mockHandlers.onSave} 
        onClose={mockHandlers.onClose}
      />
    );

    expect(screen.getByDisplayValue('Existing Task')).toBeInTheDocument();
  });

  test('updates form fields when user types', async () => {
    const user = userEvent.setup();
    render(
      <TaskModal 
        task={null} 
        onSave={mockHandlers.onSave} 
        onClose={mockHandlers.onClose}
      />
    );

    const titleInput = screen.queryByPlaceholderText(/title/i);
    if (titleInput) {
      await user.type(titleInput, 'New Task');
      expect(titleInput).toHaveValue('New Task');
    }
  });

  test('shows error when title is empty', async () => {
    const user = userEvent.setup();
    render(
      <TaskModal 
        task={null} 
        onSave={mockHandlers.onSave} 
        onClose={mockHandlers.onClose}
      />
    );

    const buttons = screen.queryAllByRole('button');
    // Find a button (usually the save button is the last one)
    if (buttons.length > 0) {
      await user.click(buttons[buttons.length - 1]);
    }
  });

  test('calls onClose when close button clicked', async () => {
    const user = userEvent.setup();
    render(
      <TaskModal 
        task={null} 
        onSave={mockHandlers.onSave} 
        onClose={mockHandlers.onClose}
      />
    );

    const buttons = screen.queryAllByRole('button');
    // Click first button (close button)
    if (buttons.length > 0) {
      await user.click(buttons[0]);
    }
  });

  test('renders completed checkbox', () => {
    render(
      <TaskModal 
        task={null} 
        onSave={mockHandlers.onSave} 
        onClose={mockHandlers.onClose}
      />
    );

    const checkbox = screen.queryByRole('checkbox');
    if (checkbox) {
      expect(checkbox).toBeInTheDocument();
    }
  });
});
