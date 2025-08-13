import {Link} from 'react-router'

const MailboxList = ({mailboxes}) => {
    return (
        <>
        <h1>Mailbox List</h1>
        {mailboxes.map(mailbox => {
           return <Link to={`/mailboxes/${mailbox._id}`}>Mailbox {mailbox._id}</Link>   
        })}
        </>
    )
}

export default MailboxList