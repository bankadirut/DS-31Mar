import { Button } from './Button';

// ── Icons ──────────────────────────────────────────────────────────────
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 3a.75.75 0 0 1 .75.75v3.5h3.5a.75.75 0 0 1 0 1.5h-3.5v3.5a.75.75 0 0 1-1.5 0v-3.5h-3.5a.75.75 0 0 1 0-1.5h3.5v-3.5A.75.75 0 0 1 8 3Z" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M3.75 8a.75.75 0 0 1 .75-.75h5.19L7.22 4.78a.75.75 0 1 1 1.06-1.06l3.5 3.5a.75.75 0 0 1 0 1.06l-3.5 3.5a.75.75 0 0 1-1.06-1.06l2.47-2.47H4.5A.75.75 0 0 1 3.75 8Z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M6.5 1.75a.25.25 0 0 1 .25-.25h2.5a.25.25 0 0 1 .25.25V3h-3V1.75Zm-1.5 0A1.75 1.75 0 0 1 6.75 0h2.5A1.75 1.75 0 0 1 11 1.75V3h2.25a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1 0-1.5H5V1.75ZM4.496 6.675l.66 6.6a.25.25 0 0 0 .249.225h5.19a.25.25 0 0 0 .249-.225l.66-6.6a.75.75 0 0 1 1.492.149l-.66 6.6A1.748 1.748 0 0 1 10.595 15H5.405a1.748 1.748 0 0 1-1.741-1.576l-.66-6.6a.75.75 0 1 1 1.492-.149Z" />
  </svg>
);

// ── Meta ───────────────────────────────────────────────────────────────
/** @type {import('@storybook/react').Meta<typeof Button>} */
const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Button component สร้างด้วย **React Aria** เพื่อ accessibility ครบถ้วน และ **Tailwind CSS** จาก Design Tokens ของ project',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
      description: 'รูปแบบของปุ่ม',
      table: { defaultValue: { summary: 'primary' } },
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: 'ขนาดของปุ่ม',
      table: { defaultValue: { summary: 'md' } },
    },
    isDisabled: {
      control: 'boolean',
      description: 'ปิดการใช้งานปุ่ม',
      table: { defaultValue: { summary: false } },
    },
    isLoading: {
      control: 'boolean',
      description: 'แสดง loading spinner',
      table: { defaultValue: { summary: false } },
    },
    children: {
      control: 'text',
      description: 'ข้อความในปุ่ม',
    },
  },
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    isDisabled: false,
    isLoading: false,
  },
};

export default meta;

// ── Playground (interactive) ───────────────────────────────────────────
export const Playground = {
  args: {
    children: 'Click me',
  },
};

// ── Variants ───────────────────────────────────────────────────────────
export const Variants = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'ทุก variant ของ Button ใน state ปกติ' },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  ),
};

// ── Sizes ──────────────────────────────────────────────────────────────
export const Sizes = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'SM (h-8), MD (h-10), LG (h-12)' },
    },
  },
  render: () => (
    <div className="flex items-center gap-3 p-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

// ── With Icons ─────────────────────────────────────────────────────────
export const WithIcons = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'ใช้ leftIcon และ rightIcon' },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button leftIcon={<PlusIcon />}>Add Item</Button>
      <Button variant="outline" rightIcon={<ArrowIcon />}>Continue</Button>
      <Button variant="secondary" leftIcon={<PlusIcon />} rightIcon={<ArrowIcon />}>Both</Button>
      <Button variant="destructive" leftIcon={<TrashIcon />}>Delete</Button>
      <Button variant="ghost" leftIcon={<PlusIcon />} size="sm">Small + Icon</Button>
    </div>
  ),
};

// ── Loading ────────────────────────────────────────────────────────────
export const Loading = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'isLoading แสดง spinner และ disable อัตโนมัติ' },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button isLoading>Saving...</Button>
      <Button variant="secondary" isLoading>Loading</Button>
      <Button variant="outline" isLoading size="sm">Wait</Button>
    </div>
  ),
};

// ── Disabled ───────────────────────────────────────────────────────────
export const Disabled = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'isDisabled ใช้ React Aria — keyboard/mouse accessible' },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <Button isDisabled>Primary</Button>
      <Button variant="secondary" isDisabled>Secondary</Button>
      <Button variant="outline" isDisabled>Outline</Button>
      <Button variant="ghost" isDisabled>Ghost</Button>
      <Button variant="destructive" isDisabled>Destructive</Button>
    </div>
  ),
};

// ── All States (Primary) ───────────────────────────────────────────────
export const AllStates = {
  name: 'All States — Primary',
  parameters: {
    controls: { disable: true },
    docs: {
      description: { story: 'ครบทุก state: Default, Hover (hover over), Pressed, Disabled, Loading' },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-end gap-4 p-4">
      {[
        { label: 'Default', props: {} },
        { label: 'Disabled', props: { isDisabled: true } },
        { label: 'Loading', props: { isLoading: true } },
      ].map(({ label, props }) => (
        <div key={label} className="flex flex-col items-center gap-2">
          <Button {...props}>{label}</Button>
          <span className="text-xs text-neutral-400">{label}</span>
        </div>
      ))}
    </div>
  ),
};

// ── Matrix ─────────────────────────────────────────────────────────────
export const Matrix = {
  name: 'Full Matrix — All Variants × Sizes',
  parameters: {
    controls: { disable: true },
    layout: 'padded',
    docs: {
      description: { story: 'ทุก variant × size ใน Default state' },
    },
  },
  render: () => {
    const variants = ['primary', 'secondary', 'outline', 'ghost', 'destructive'];
    const sizes = ['sm', 'md', 'lg'];
    return (
      <div className="overflow-x-auto p-4">
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-neutral-400 uppercase">Variant</th>
              {sizes.map(s => (
                <th key={s} className="px-4 py-2 text-center text-xs font-medium text-neutral-400 uppercase">{s.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {variants.map(variant => (
              <tr key={variant} className="border-t border-border-default">
                <td className="px-4 py-3 text-sm font-medium text-text-muted capitalize">{variant}</td>
                {sizes.map(size => (
                  <td key={size} className="px-4 py-3 text-center">
                    <Button variant={variant} size={size}>{variant}</Button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },
};
