import  {useState} from 'react'
import { Textarea } from './textarea'
import { Button } from './button'
import { Input } from './input'

const MessageForm = () => {

    const [message, setMessage] = useState<string>("");
    const [delay, setDelay] = useState<number>(0);
    const [isSending, setIsSending] = useState<boolean>(false);
    const [timerid, setTimerid] = useState<NodeJS.Timeout | null>(null);
    const [sentMessage, setSentMessage] = useState<string>("");

    // This component is a simple form for sending messages with a delay.
 const handleSend = () => {

        setIsSending(true)

        const id = setTimeout(() => {
            setSentMessage(message);
            setIsSending(false);
            setMessage("");
    
        }, delay * 1000);

        setTimerid(id);
 }


 const handleCancel = () => {
    if (timerid) {
        clearTimeout(timerid);
    }
    setIsSending(false);

 }

  return (
    <div className='max-w-md mx-auto mt-20 border p-4 rounded shadow-md bg-white space-y-4'>
        <h2 className='text-2xl font-bold text-gray-700'>DM Delay Button</h2>


        <Textarea
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => {
                setMessage(e.target.value);
            }}  
        />
        
        <Input
            type="number"
            value = {delay}
            className="mt-4"
            onChange = { (e) => {
                setDelay(Number(e.target.value));
            }}
            disabled={isSending}
        />

        {!isSending? (
            <Button className="w-full " onClick={handleSend}>
            Send with delay
        </Button>
        ) : (
            <Button className="w-full " variant="destructive" onClick={handleCancel}>
            Cancel Sending
        </Button>
        )}  

        {sentMessage && 
        (<div className='bg-green-100 border rounded p-3 text-green-700'>
        <p className='text-sm font-semibold'>Message Sent:</p>
        <p className='text-sm'>{sentMessage}</p>
        </div>)}


    </div>
  )
}

export default MessageForm