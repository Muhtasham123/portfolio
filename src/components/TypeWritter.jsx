import React from 'react'
import {useState, useEffect} from 'react'

const TypeWritter = ({wrapperClasses, classes, textArray, cursorRequired}) => {
    const [headline, setHeadline] = useState("")
    const [reverse, setReverse] = useState(false)
    const [iter, setIter] = useState(0)
    const [headlineIndex, setHeadlineIndex] = useState(0)
    const headlineStr = textArray

    useEffect(() => {
            let timeout;
    
            const interval = setInterval(() => {
                if (!reverse) {
                    if (iter < headlineStr[headlineIndex].length) {
                        const newHeadline = headlineStr[headlineIndex].slice(0, iter + 1)
                        setHeadline(newHeadline);
                        setIter((prev) => prev + 1);
                    } else {
                        clearInterval(interval);
    
                        timeout = setTimeout(() => {
                            setReverse(true);
                        }, 1000);
                    }
                } else {
                    if (iter > 0) {
                        const newHeadline = headlineStr[headlineIndex].slice(0, iter - 1)
                        setHeadline(newHeadline);
                        setIter((prev) => prev - 1);
                    } else {
                        clearInterval(interval);
    
                        timeout = setTimeout(() => {
                            setReverse(false);
                            setHeadlineIndex((prev) => (prev + 1) % headlineStr.length);
                        }, 500);
                    }
                }
                
            }, 50);
    
            return () => {
                clearInterval(interval);
                clearTimeout(timeout);
            };
        }, [iter, reverse, headlineIndex]);
  return (
      <div className={wrapperClasses}>
          <h1 className={classes}>{headline}</h1>
          {
            cursorRequired ?
          <p className='text-red-500 font-bold'>_</p>
          :
          ""
        }
      </div>
  )
}

export default TypeWritter