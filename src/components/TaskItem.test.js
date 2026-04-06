import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskItem from './TaskItem';

describe('TaskItem Component', () => {
	const mockTask = {
		id: 1,
		title: 'Buy groceries',
		description: 'Milk, eggs, bread',
		completed: false,
		owner_id: 1,
	};

	const mockHandlers = {
		onToggle: jest.fn(),
		onEdit: jest.fn(),
		onDelete: jest.fn(),
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});

	test('renders task with title', () => {
		render(<TaskItem task={mockTask} {...mockHandlers} />);
		expect(screen.getByText('Buy groceries')).toBeInTheDocument();
	});

	test('renders completed task with completed class', () => {
		const completedTask = { ...mockTask, completed: true };
		const { container } = render(<TaskItem task={completedTask} {...mockHandlers} />);
		expect(container.querySelector('.task-item.completed')).toBeInTheDocument();
	});

	test('calls onToggle when checkbox clicked', async () => {
		const user = userEvent.setup();
		render(<TaskItem task={mockTask} {...mockHandlers} />);
		const checkButton = screen.getByLabelText('Toggle complete');
		await user.click(checkButton);
		expect(mockHandlers.onToggle).toHaveBeenCalledTimes(1);
	});

	test('calls onEdit when edit button clicked', async () => {
		const user = userEvent.setup();
		render(<TaskItem task={mockTask} {...mockHandlers} />);
		const editButton = screen.getByTitle('Edit');
		await user.click(editButton);
		expect(mockHandlers.onEdit).toHaveBeenCalledTimes(1);
	});

	test('calls onDelete when delete button clicked', async () => {
		const user = userEvent.setup();
		render(<TaskItem task={mockTask} {...mockHandlers} />);
		const deleteButton = screen.getByTitle('Delete');
		await user.click(deleteButton);
		expect(mockHandlers.onDelete).toHaveBeenCalledTimes(1);
	});

	test('renders task description when present', () => {
		render(<TaskItem task={mockTask} {...mockHandlers} />);
		expect(screen.getByText('Milk, eggs, bread')).toBeInTheDocument();
	});

	test('does not render description when missing', () => {
		const taskNoDesc = { ...mockTask, description: null };
		render(<TaskItem task={taskNoDesc} {...mockHandlers} />);
		expect(screen.queryByText('Milk, eggs, bread')).not.toBeInTheDocument();
	});
});