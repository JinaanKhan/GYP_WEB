import { Loader2 } from 'lucide-react';
import React, { useState } from 'react'
import axios from "axios";
import { toast } from 'react-toastify';


const Contact = () => {

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [msg,setMsg] = useState("")
  const [loading,setLoading] = useState(false)

  const sendMail = async(e)=>{
    e.preventDefault();
    setLoading(true);

    try{
      const {data} = await axios.post(
       "http://localhost:4000/send/mail",
       {
        name,email,message:msg
       },
       {
        withCredentials: true,
        headers: {"Content-Type": "application/json"}
       }
      );
      setName("");
      setEmail("");
      setMsg("");
      toast.success(data.message);
      setLoading(false);

    }
    catch(err){
      setLoading(false);
      // toast.error(err.response.data.message);
      toast.error(err?.response?.data?.message || "Please provide all details");  
    }
  //   catch (err) {
  // console.log("FULL ERROR:", err);

  }



  return (
    <section className='contact'>
       <form onSubmit={sendMail}>
         <h1>CONTACT US</h1>
         <div>
          <label>Name</label>
          <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
         </div>
         <div>
          <label>Email</label>
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
         </div>
         <div>
          <label>Message</label>
          <input type="text" value={msg} onChange={(e)=>setMsg(e.target.value)} />
         </div>

         <button
          type='submit'
           disabled={loading}
            style={
              {display:"flex",
              justifyContent:"center",
              alignItems:"center",
              gap:"15px"}
            }>
              {loading && <Loader2 size={20} color='white' className="spin"/> }
           Send Message
         </button>

       </form>
    </section>
  )
}

export default Contact