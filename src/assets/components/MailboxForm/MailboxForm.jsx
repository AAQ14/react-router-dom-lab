import {useNavigate} from "react-router"
import { useState } from "react";

const MailboxForm= ({addBox, mailboxes}) => {
  const navigate = useNavigate();

  const [newBox, setNewBox]= useState({
    _id : 0,
    boxSize: '',
    boxOwner: '',
  })


  function handleChange(event) {
    setNewBox({...newBox, _id : mailboxes.length + 1, [event.target.name] : event.target.value})
    console.log(newBox)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    addBox(newBox)
    navigate("/mailboxes")
  }

  return (
    <>
      <form
        // onSubmit={() => {event.preventDefault();addBox;navigate("/"); }}
        onSubmit = {handleSubmit}
     >
        <label>Enter a Boxholder: </label>
        <input name="boxOwner" onChange={handleChange} value={newBox.boxOwner}></input>

        <label>Select a Box Size: </label>
        <select name="boxSize" value={newBox.boxSize} onChange={handleChange}>
          <option disabled value=''>Select a size</option>
          <option value='Small'>Small</option>
          <option value='Medium'>Medium</option>
          <option value='Large'>Large</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default MailboxForm