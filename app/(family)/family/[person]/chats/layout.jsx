import Chats from '@/pages/Chats.jsx';

// The list of people and the open conversation are one screen. As a layout it stays in place while the
// address moves between /chats and /chats/<person>, so the list is not rebuilt on every tap.
export default function Layout() { return <Chats />; }
