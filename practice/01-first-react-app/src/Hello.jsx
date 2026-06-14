function Hello(){

    let myName = "Rohit";
    let fullName = () => {
        return "Rohit Jangid";
    }

    return <h3>
        Hello This is the future speaking. i am your master {fullName()}
    </h3>
}

export default Hello;