// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders JestJalebi title', () => {
    render(<App />);
    const titleElement = screen.getByText(/JestJalebi/i);
    expect(titleElement).toBeInTheDocument();
});
