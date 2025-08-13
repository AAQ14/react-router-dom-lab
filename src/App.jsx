// src/App.jsx

import { BrowserRouter as Router,  Routes, Route} from 'react-router';
import {useState} from 'react'

import NavBar from './assets/components/NavBar/NavBar';
import MailboxList from './assets/components/MailboxList/MailboxList';
import MailboxDetails from './assets/components/MailboxDetails/MailboxDetails';
import MailboxForm from './assets/components/MailboxForm/MailboxForm';
import LetterForm from './assets/components/LetterForm/LetterForm';


const App = () => {
  const [mailboxes, setMailboxes] = useState([{
    _id: 1,
    boxSize: '',
    boxOwner: ''
  }])

  const [letters, setLetters] = useState([{
    mailboxId: 0,
    recipient: "",
    message: "",
  }])

  const addBox = (formData) => {
    setMailboxes([...mailboxes, formData])
  }
  
  const addLetter = (formData) => {
    setLetters([...letters, formData])
  }
  
  console.log(mailboxes)
  return (
    <>
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<main><h1>Post Office</h1></main>}/>
        <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />
        <Route path="/new-mailbox" element={<MailboxForm addBox={addBox} mailboxes={mailboxes}/>}/>
        <Route path="/mailboxes/:mailboxId" element={<MailboxDetails mailboxes={mailboxes} letters={letters}/>} />
        <Route path="/new-letter" element={< LetterForm addLetter={addLetter}  mailboxes={mailboxes}/>}/>
      </Routes>
    </Router>
    </>
  )
};

export default App;