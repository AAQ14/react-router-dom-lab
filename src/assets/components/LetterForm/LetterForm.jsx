import { useNavigate } from "react-router";
import { useState } from "react";

const LetterForm = ({ mailboxes, addLetter }) => {

    const navigate = useNavigate()

  const [newLetter, setNewLetter] = useState({
    mailboxId: 0,
    recipient: "",
    message: "",
  });

  function handleChange(event) {
    setNewLetter({...newLetter, [event.target.name]: event.target.value})
    console.log(newLetter)
  }

  function handleSubmit(event) {
    event.preventDefault()
    addLetter(newLetter)
    navigate(`/mailboxes/${newLetter.mailboxId}`)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Select a Mailbox</label>
        <select name="mailboxId" value={newLetter.mailboxId} onChange={handleChange}>
        <option disabled value=''>select a mail box</option>
        {mailboxes.map((mailbox) => (
            <option value={mailbox._id}>Mailbox {mailbox._id}</option>
        ))}
        </select>

        <label>Recipient</label>
        <input name="recipient" placeholder="Recipient name" value={newLetter.recipient} onChange={handleChange}></input>

        <label>Message</label>
        <input  name="message" placeholder="Message" value={newLetter.message} onChange={handleChange}></input>

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default LetterForm;
