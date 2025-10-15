import { render, screen } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import Test from './Test';

const renderWithMantine = (component: React.ReactElement) => {
  return render(
    <MantineProvider>{component}</MantineProvider>
  );
};

describe('Test', () => {
  it('should render successfully', () => {
    renderWithMantine(<Test />);
    expect(screen.getByTestId('test')).toBeInTheDocument();
  });
});