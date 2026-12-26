// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders DoubleDosa title', () => {
    render(<App />);
    const titleElement = screen.getByText(/DoubleDosa/i);
    expect(titleElement).toBeInTheDocument();
});
