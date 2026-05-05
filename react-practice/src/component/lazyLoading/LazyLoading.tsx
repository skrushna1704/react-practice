import React, { lazy, Suspense } from 'react'

const LazyLoading = () => {
    const LazyStateManagementMultiStateForm=lazy(()=>import('../state-management-multiForm/StateManagementMultiStateForm'))
  return (
    <div>
        <h1>Lazy Loading.....</h1>
        <Suspense fallback={<div>Loading...</div>}>
        <LazyStateManagementMultiStateForm/>
        </Suspense>
    </div>
  )
}

export default LazyLoading
