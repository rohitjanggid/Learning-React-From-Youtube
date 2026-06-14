const EmptyTodo = ({todoItems}) => {

    return <>
    {todoItems.length == 0 && <h4>No data!</h4>}
    </>
}

export default EmptyTodo;