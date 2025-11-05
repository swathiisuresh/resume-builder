import { Box, Paper } from '@mui/material';
import React, { useEffect, useState } from 'react'
import { MdOutlineDelete } from "react-icons/md";
import { Link } from 'react-router-dom';
import { getHistoryAPI } from '../services/allAPI';
import { dltHistoryAPI } from '../services/allAPI';
function History() {
  const [resume,setResume]=useState([])
  const gethistory=async()=>{
    try{
      const result=await getHistoryAPI()
      console.log(result);
      setResume(result.data)
      
    }
    catch(err){
      console.log(err);
      
    }
  }
  useEffect(()=>{
    gethistory()
  },[resume])


const handleRemove=async(id)=>{
  try{
    await dltHistoryAPI(id)
    gethistory()
  }
  catch(err){
    console.log(err);
    
  }
}
  return (
    <div>
      <div>
        <h1 className='text-center mt-5'>Download Resume History</h1>
        <Link to={'/'} style={{marginTop:'-50px'}} className='float-end me-5'>BACK</Link>
        <Box component="section" className='container-fluid'>
          <div className="row">
           {resume?.length>0?resume.map((item,index)=>(
             <div className="col-md-4" key={index}>
              <Paper elevation={3} sx={{my:5,p:5,textAlign:'center'}}>
                <div className="d-flex align-items-center justify-content-evenly">
                  <h6>Review At: <br/>{item?.timestamp}</h6>
                  <button className='btn text-danger fs-4 ms-5' onClick={()=>handleRemove(item?.id)}><MdOutlineDelete /></button>
                </div>
                <div className="border rounded p-3">
                  <img src={item?.imgUrl} alt="resume" className='img-fluid' />
                </div>
              </Paper>
            </div>
           )):<p>Nothing to display</p>

           }
          </div>
        </Box>
      </div>
    </div>
  )
}

export default History