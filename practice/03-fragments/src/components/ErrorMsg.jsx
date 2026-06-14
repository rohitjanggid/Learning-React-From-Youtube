const ErrorMsg = (props) => {

    return <>
    {(props.fooditem).length === 0 && <h4>i am still hungry.</h4>}
    </>
}

export default ErrorMsg;