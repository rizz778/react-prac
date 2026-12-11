import React from 'react'

export const UseCallback = () => {
    // useCallback memoizes a function
    // React.memo skips rendering of child if props haven't been changed
    // so useCallback memoizes a function doesn't create a new function
    // React.memo helps to prevent child re render if props haven't been changed
    // const handleClick=useCallback(()=>{
    // if dependency changes the function is created new the child will be rendered again
    // },[dependency])
    return (
        <div>UseCallback</div>
    )
}
