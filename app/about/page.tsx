"use client"

import { useState } from 'react'
import styles from './Button.module.css'


export default function Page() {

const[message, setMessage]= useState("Hello")

const changeMessage=()=>{
  if(message==="Hello"){
    setMessage("I am dipshan Ranabhat, I am learning next js")
  }
  else{
    setMessage("Hello")
  }
}
    return (
      <div>
      <h1>{message}</h1>
      <button className={styles.btn} onClick={changeMessage} > dipshan ranabhat</button>
    </div>
    )
}