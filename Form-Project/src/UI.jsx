
function UI(props){
    return(
        <ul>
            {props.data.map((value)=>{
                return <li>{value.Name}|{value.Mobile}|{value.Address}</li>
            })}
        </ul>
    )
}
export default UI;