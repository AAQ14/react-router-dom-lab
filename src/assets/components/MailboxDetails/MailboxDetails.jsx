import { useParams } from "react-router";

const MailboxDetails = ({ mailboxes, letters }) => {
  const { mailboxId } = useParams();
  const selectedBox = mailboxes.find((mailbox) => mailbox._id == mailboxId);
  const selectedLetters = letters.filter((letter) => letter.mailboxId == mailboxId) 

  return (
    <>
        <h1>Mailbox {mailboxId}</h1>
      <h3>Details</h3>
      <div key={selectedBox._id} className="mail-box">
        <p>Boxholder: {selectedBox.boxOwner}</p>
        <p>BoxSize: {selectedBox.boxSize}</p>
        <h4>Letters</h4>
        {selectedLetters.map(letter => (
          <>
          <p>{letter.recipient}</p>
          <p>{letter.message}</p>
          </>
        ))}
      </div>

    </>
  );
};

export default MailboxDetails;
