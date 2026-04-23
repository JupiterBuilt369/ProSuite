import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Notes from './tools/Notes';
import TodoList from './tools/TodoList';
import Pomodoro from './tools/Pomodoro';
import CalendarTool from './tools/Calendar';
import KanbanBoard from './tools/KanbanBoard';
import Timetable from './tools/Timetable';
import CodeSnippets from './tools/CodeSnippets';
import MarkdownEditor from './tools/MarkdownEditor';
import Bookmarks from './tools/Bookmarks';
import Flashcards from './tools/Flashcards';
import Calculator from './tools/Calculator';
import Whiteboard from './tools/Whiteboard';
import HabitTracker from './tools/HabitTracker';
import Journal from './tools/Journal';
import PasswordGenerator from './tools/PasswordGenerator';
import Expenses from './tools/Expenses';
import StickyWall from './tools/StickyWall';
import JsonFormatter from './tools/JsonFormatter';
import ColorPicker from './tools/ColorPicker';
import TypingSpeed from './tools/TypingSpeed';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/todo" element={<TodoList />} />
        <Route path="/pomodoro" element={<Pomodoro />} />
        <Route path="/calendar" element={<CalendarTool />} />
        <Route path="/kanban" element={<KanbanBoard />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/snippets" element={<CodeSnippets />} />
        <Route path="/markdown" element={<MarkdownEditor />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/flashcards" element={<Flashcards />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/whiteboard" element={<Whiteboard />} />
        <Route path="/habits" element={<HabitTracker />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/passwords" element={<PasswordGenerator />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/sticky" element={<StickyWall />} />
        <Route path="/json" element={<JsonFormatter />} />
        <Route path="/colors" element={<ColorPicker />} />
        <Route path="/typing" element={<TypingSpeed />} />
      </Route>
    </Routes>
  );
}
