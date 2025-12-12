import { useEffect, useState } from "react"

export const usePagination = (total,limit)=>{

    const [countButton, setCountButton] = useState()
useEffect(()=>{
    setCountButton(Math.round(total/limit))
},[])

    return {countButton}
}