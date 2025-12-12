import { usePagination } from "./usePagination"

export const Pagination = ({total=100, page, limit, setPage})=>{
    const {countButton} = usePagination(total, limit)

    console.log(Array(countButton))
    return <div>
        {Array(countButton).fill('').map((el, index)=><button onClick={()=>{setPage(index+1)}} style={{backgroundColor:page === index + 1 ? 'red':'green', margin:10, padding:10}}>{index + 1}</button>)}
        </div>
}