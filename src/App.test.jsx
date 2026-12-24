import { MockedProvider } from '@apollo/client/testing';
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App.jsx';
import { city_query } from './graphql/queries.js';
import Home from './pages/Home.jsx';

test('renders the weather search form before a city is entered', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Weather' })).toBeInstanceOf(HTMLElement);
  expect(screen.getByLabelText('Enter City:').value).toBe('');
  expect(screen.getByRole('button', { name: 'Search' })).toBeInstanceOf(HTMLButtonElement);
  expect(screen.queryByText(/Temperature:/)).toBeNull();
});

const request = { query: city_query, variables: { name: 'Boston' } };

function searchBoston(mock) {
  render(
    <MockedProvider mocks={[{ request, ...mock }]}>
      <Home />
    </MockedProvider>
  );
  fireEvent.change(screen.getByLabelText('Enter City:'), { target: { value: 'Boston' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
}

test('displays the weather returned for the selected city', async () => {
  searchBoston({
    result: {
      data: {
        getCityByName: {
          name: 'Boston',
          country: 'US',
          id: '4930956',
          coord: { lat: 42.36, lon: -71.06 },
          weather: {
            summary: { title: 'Clear', description: 'clear sky', icon: '01d' },
            temperature: { actual: 290, feelsLike: 289, min: 288, max: 291 },
            wind: { speed: 3, deg: 90 },
            clouds: { all: 0, visibility: 10000, humidity: 54 },
          },
        },
      },
    },
  });

  expect(await screen.findByRole('heading', { name: 'Boston, US' })).toBeInstanceOf(HTMLElement);
  expect(screen.getByRole('heading', { name: 'Temperature: 290' })).toBeInstanceOf(HTMLElement);
});

test('displays an error when the weather request fails', async () => {
  searchBoston({ error: new Error('Weather API unavailable') });

  expect(await screen.findByRole('heading', { name: 'Error: Weather API unavailable' })).toBeInstanceOf(HTMLElement);
});
