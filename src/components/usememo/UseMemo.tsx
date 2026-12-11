import React, { useEffect, useMemo, useState } from 'react'

export const UseMemo = () => {
    // useMemo hook is basically used for memoization
    // useCallback is used for memoization of the function
    // whenver a component renders the calcualtion is performed again inorder to prevent rendering it again we memoize it 


    // const result=useMemo(()=>{
    //     return calculate()
    // },[dependencies])

    // memoizes the result prevents its recalculation every time a component re-renders

    // it listens to an input value which is dependency array if it is same that it uses memoized value
    return (
        <>
            {/* <div>{result}</div> */}
        </>
    )
}
