import { Route, Routes } from 'react-router-dom';
import DailyGamesView from '~/views/daily-games';
import PlayByPlayView from '~/views/play-by-play';
import '~/app.css';

function App() {
  return (
    <Routes>
      <Route path="/play-by-play/:gameId" element={<PlayByPlayView />} />
      <Route path="/daily-games/:date?" element={<DailyGamesView />} />
      <Route path="*" element={<DailyGamesView />} />
    </Routes>
  );
}

export default App;
