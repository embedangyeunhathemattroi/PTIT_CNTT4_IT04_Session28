import React from 'react'

export default function EX7() {
    const arrs = [1,2,3,4,5]
    const prinCallback = (index:number, item: number, arr: number[])=>{
       console.log(`Index: ${index} | Value: ${item} | Array :`, arr);
       
    }
    const myForEach = (arr: number[], callback:(index:number, item: number, arr: number[])=>void) => {
      for(let i = 0 ; i < arr.length; i++){
        callback(i, arr[i], arr)
      }
        
    }
    myForEach(arrs,prinCallback)
  return (
    <div>EX7:ket qua trong console log</div>
  )
}