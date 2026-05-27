import { useState,useRef } from 'react';
import styles from './Quiz.module.css';
import { data } from '../../assets/data';

function Quiz(){
    let [index,setIndex] = useState(0);
    let [question,setQuestion] = useState(data[index]);
    let [lock,setLock] = useState(false);
    let [score,setScore] = useState(0);
    let [result,setResult] = useState(false);

    let Option1 = useRef(null);
    let Option2 = useRef(null);
    let Option3 = useRef(null);
    let Option4 = useRef(null);

    let option_array = [Option1,Option2,Option3,Option4];

    function checkAns(event,ans){
        if(!lock){
            if(ans === question.ans){
                event.target.classList.add(styles.correct);
                setLock(true);
                setScore((p)=>{return p+1;});
            } else {
                event.target.classList.add(styles.incorrect);
                setLock(true);
                option_array[question.ans-1].current.classList.add(styles.correct);
            }
        }
    };

    function handleNextButtonClick(){
        if(lock){
            if(index >= data.length-1){
                setResult(() => {return true;});
                return 0;
            }
            setLock(()=>{return false;});
            option_array.forEach((item)=>{item.current.classList.remove(styles.correct,styles.incorrect)});
            setIndex(++index);
            //setIndex((p) => {p=p+1;return p;});
            setQuestion(() => {return data[index];});
        }
    }
    function handleReset(){
        setIndex(0);
        setQuestion(data[0]);
        setResult(false);
        setScore(0);
        setLock(false);
    }

    return(
        <div className={styles.container}>
            <h1>Quiz App</h1>
            <hr />
            {result?
            <h2 className={styles.centerElement}>
                <div className={styles.score}>You Scored: {score} out of {data.length} questions.</div>
                <button onClick={handleReset}>Reset</button>
            </h2>:
            <div>
                <h2>{index+1}. {question.question}</h2>
                <ul>
                    <li ref={Option1} onClick={(event)=>{checkAns(event,1)}}>{question.option1}</li>
                    <li ref={Option2} onClick={(event)=>{checkAns(event,2)}}>{question.option2}</li>
                    <li ref={Option3} onClick={(event)=>{checkAns(event,3)}}>{question.option3}</li>
                    <li ref={Option4} onClick={(event)=>{checkAns(event,4)}}>{question.option4}</li>
                </ul>
                <div className={styles.playground}>
                    <button onClick={handleNextButtonClick}>Next</button>
                    <div className={styles.index}>{index+1} of {data.length} questions</div>
                </div>
            </div>}
        </div>
    )
}
export {Quiz};