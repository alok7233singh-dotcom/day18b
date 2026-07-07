function Greeting(props){
    
    let{name} = props;
    return(
        <>
        <h1> GOOD MORNING {name}</h1>
        {props.course && <h2> you are in course {props.course}</h2>}
        </>
    );
}

export default Greeting;