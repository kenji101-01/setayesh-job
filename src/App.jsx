import { useSelector } from 'react-redux';
import SignInFlow from './components/SignInFlow';
import ProfileDashboard from './components/ProfileDashboard';

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <>
      {isAuthenticated ? <ProfileDashboard /> : <SignInFlow />}
    </>
  );
}

export default App;
