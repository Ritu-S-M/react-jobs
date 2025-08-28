import {
  Route,
  createRoutesFromElements,
  createBrowserRouter,
  RouterProvider} 
  from 'react-router-dom'
import MainLayout from './Layout/MainLayout.jsx'
import HomePage from './Pages/HomePage.jsx'
import JobsPage from './Pages/JobsPage.jsx'
import JobPage, { jobLoader } from './Pages/JobPage.jsx'
import AddJobsPage from './Pages/AddJobsPage.jsx'
import NotFoundPage from './Pages/NotFoundPage.jsx'
import EditJobPage from './Pages/EditJobPage.jsx'


const App = () => {
  const addNewJob = async (newJob) =>
  {
    const res = await fetch('/api/jobs',{
      method : 'POST',
      headers : {
        'Content-Type' : 'application/json'
      },
      body : JSON.stringify(newJob),
    }
    );
    return;
  };
  // Delete Job
  const deleteJob = async (jodID) =>
  {
    const res = await fetch(`/api/jobs/${jodID}`,{
      method : 'DELETE',
    });
    return;
  }

  // Update Job
  const updateJob = async (job) =>
  {
    const res = await fetch(`/api/jobs/${job.id}`,{
      method : 'PUT',
      headers : {
        'Content-Type' : 'application/json'
      },
      body : JSON.stringify(job),
    }
    );
    return;
  }

  let router = createBrowserRouter(
    createRoutesFromElements( <Route path='/' element = {<MainLayout/>}>
      <Route index element={<HomePage />}/>
      <Route path='/jobs' element={<JobsPage />}/>
      <Route path='/edit-job/:id' element={<EditJobPage UpdateOnSubmit={updateJob}/>} loader={jobLoader}/>
      <Route path='/jobs/:id' element={<JobPage deleteJob={deleteJob}/>} loader={jobLoader}/>
      <Route path='/add-job' element={<AddJobsPage addJobOnSubmit={addNewJob}/>}/>
      <Route path='*' element={<NotFoundPage />}/>
    </Route>
  ))
  return (
    <RouterProvider router={router} />
  )
}

export default App