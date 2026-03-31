import '../src/index.css';

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    backgrounds: {
      default: 'white',
      values: [
        { name: 'white',   value: '#ffffff' },
        { name: 'subtle',  value: '#fafafa' },
        { name: 'dark',    value: '#171717' },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
