"use client";

export default function CourseError({
    error,
    reset,
}:{
error:Error;
reset:() =>void;
}
){
    return(
        <div style={{padding:"20px"}}>
            <h2>Something went wrong</h2>
            <p>{error.message}</p>

            <button onClick={reset}>try again</button>
        </div>
    );
}