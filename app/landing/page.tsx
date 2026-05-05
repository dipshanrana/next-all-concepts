"use client"

import { useState } from "react"
import styles from "./List.module.css"

export default function Landing() {
const color = ["Red", "blue", "orange", "black","purple"]
const [colorSelect, setColorSelect]= useState(0)


const changeColor = (index: number)=>{

  setColorSelect(index);
  
}

  return (

    <div>
    <ul>
    {color.map((colors,index)=>(<li onClick={()=>changeColor(index)} key={index} className={colorSelect===index?`${styles.btn} ${styles.okay}` :styles.btn}>{colors}</li>))}
    </ul>
    </div>

  )
}