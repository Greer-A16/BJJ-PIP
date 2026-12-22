import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/pages/login/Login/Login'
import Dashboard from './components/pages/Dashboard/Dashboard/Dashboard';
import AppLayout from './components/layout/AppLayout';
import TrainingSessions from './components/pages/TrainingSessions/TrainingSessions/TrainingSessions';
import Techniques from './components/pages/Techniques/Techniques/Techniques';
import Positions from './components/pages/Positions/Positions/Positions';
import Sequences from './components/pages/Sequences/Sequences/Sequences';
import CreateTrainingSession from './components/pages/TrainingSessions/CreateTrainingSession/CreateTrainingSession';
import CreateTechnique from './components/pages/Techniques/CreateTechnique/CreateTechnique';
import CreatePosition from './components/pages/Positions/CreatePosition/CreatePosition';
import CreateSequence from './components/pages/Sequences/CreateSequences/CreateSequence';
import CreateSequenceSteps from './components/pages/SequenceSteps/CreateSequenceSteps/CreateSequenceSteps';
import CreateGym from './components/pages/Gyms/CreateGym/CreateGym';
import MyGyms from './components/pages/Gyms/MyGyms/MyGyms';
import ViewGym from './components/pages/Gyms/ViewGym/ViewGym';
import CreateAccount from './components/pages/login/CreateAccount/CreateAccount';
import JoinGym from './components/pages/Gyms/JoinGym/JoinGym';
import Network from './components/pages/Network/Network';
import MyClasses from './components/pages/Classes/MyClasses/MyClasses';
import RegisterClasses from './components/pages/Classes/RegisterClasses/RegisterClasses';
import ScheduleClass from './components/pages/Classes/ScheduleClasses/ScheduleClass';
import ViewScheduledClassInstance from './components/pages/Classes/ViewClassInstance/ViewScheduledClassInstance';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Matches from './components/pages/Matches/Matches/Matches';
import CreateMatch from './components/pages/Matches/CreateMatch/CreateMatch';
import ViewMatch from './components/pages/Matches/ViewOneMatch/ViewMatch';
import ViewMatchAnalysis from './components/pages/MatchAnalysis/MatchAnalysis/ViewMatchAnalysis';
import Members from './components/pages/Members/GymMembers/Members';
import EditPosition from './components/pages/Positions/EditPosition/EditPosition';
import EditTechnique from './components/pages/Techniques/EditTechnique/EditTechnique';
import ViewOneTrainingSession from './components/pages/TrainingSessions/ViewOneTrainingSession/ViewOneTrainingSession';
import EditTrainingSession from './components/pages/TrainingSessions/EditTrainingSession/EditTrainingSession';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path='/'
          element={<Navigate to="/login" replace />}
        />
        <Route
          path='/login'
          element={<Login />}
        />
        <Route
          path='/create-account'
          element={<CreateAccount />}
        />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout/>}>
          
            <Route
              path='/dashboard'
              element={<Dashboard />}
            />
            <Route
              path='/training-sessions'
              element={<TrainingSessions />}
            />
            <Route
              path='/training-sessions/:id'
              element={<ViewOneTrainingSession />}
            />
            <Route
              path='/training-sessions/:id/edit'
              element={<EditTrainingSession />}
            />
            <Route
              path='/techniques'
              element={<Techniques />}
            />
            <Route
              path='/techniques/create'
              element={<CreateTechnique />}
            />
            <Route
              path='/techniques/edit/:id'
              element={<EditTechnique />}
            />
            <Route
              path='/positions'
              element={<Positions />}
            />
            <Route
              path='/positions/create'
              element={<CreatePosition />}
            />
            <Route
              path="/positions/edit/:id"
              element={<EditPosition />}
            />
            <Route
              path='/sequences'
              element={<Sequences />}
            />
            <Route
              path='/sequences/create'
              element={<CreateSequence />}
            />
            <Route
              path='/sequences/steps/create/:sequenceId'
              element={<CreateSequenceSteps />}
            />
            <Route
              path='/training-sessions/create'
              element={<CreateTrainingSession />}
            />
            <Route
              path='/my-gyms'
              element={<MyGyms />}
            />
            <Route
              path='/gym/:gym_id'
              element={<ViewGym />}
            />
            <Route
              path='/create-gym'
              element={<CreateGym />}
            />
            <Route
              path='/join-gym'
              element={<JoinGym />}
            />
            <Route
              path='/network'
              element={<Network />}
            />
            <Route
              path='/my-classes'
              element={<MyClasses />}
            />
            <Route
              path='/gym/:gym_id/register-classes'
              element={<RegisterClasses />}
            />
            <Route
              path='/gym/:gym_id/schedule-classes'
              element={<ScheduleClass />}
            />
            <Route
              path='/gym/:gym_id/class/:scheduled_class_id/date/:session_date'
              element={<ViewScheduledClassInstance />}
            />
            <Route
              path='/matches'
              element={<Matches />}
            />
            <Route
              path='/matches/create'
              element={<CreateMatch />}
            />
            <Route
              path="/matches/:id"
              element={<ViewMatch />}
            />
            <Route
              path="/match-analysis/:id"
              element={<ViewMatchAnalysis />}
            />
            <Route
              path='/gym/:gym_id/members'
              element={<Members />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
